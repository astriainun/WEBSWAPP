import React, { useRef, useState, useEffect } from "react";
import {
  Stage,
  Layer,
  Line,
  Circle,
  Rect,
  RegularPolygon,
  Transformer,
} from "react-konva";
import {
  ArrowLeft,
  Send,
  Trash2,
  Loader2,
  Info,
  RotateCcw,
  Shapes,
  Eraser,
  PenTool,
  MousePointer2,
  UploadCloud,
  ImageIcon,
} from "lucide-react";
import { useStore } from "../../store";
import { db } from "../../../lib/firebase/firebase";
import { addDoc, collection } from "firebase/firestore";

interface Props {
  onBack: () => void;
}

type Tool = "pen" | "eraser" | "select" | "shape";
type ShapeType = "circle" | "rect" | "triangle";

interface Stroke {
  tool: Tool;
  color: string;
  size: number;
  points: number[];
}

interface ShapeProps {
  id: string;
  type: ShapeType;
  x: number;
  y: number;
  fill: string;
  width?: number;
  height?: number;
  radius?: number;
  rotation?: number;
  scaleX?: number;
  scaleY?: number;
}

const ShapeElement = ({ shapeProps, isSelected, onSelect, onChange }: any) => {
  const shapeRef = React.useRef<any>(null);
  const trRef = React.useRef<any>(null);

  React.useEffect(() => {
    if (isSelected && trRef.current) {
      trRef.current.nodes([shapeRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  const props = {
    ...shapeProps,
    onClick: onSelect,
    onTap: onSelect,
    ref: shapeRef,
    draggable: isSelected,
    onDragEnd: (e: any) => {
      onChange({
        ...shapeProps,
        x: e.target.x(),
        y: e.target.y(),
      });
    },
    onTransformEnd: (e: any) => {
      const node = shapeRef.current;
      const scaleX = node.scaleX();
      const scaleY = node.scaleY();
      node.scaleX(1);
      node.scaleY(1);

      onChange({
        ...shapeProps,
        x: node.x(),
        y: node.y(),
        rotation: node.rotation(),
        width: Math.max(
          5,
          (shapeProps.width || shapeProps.radius * 2) * scaleX,
        ),
        height: Math.max(
          5,
          (shapeProps.height || shapeProps.radius * 2) * scaleY,
        ),
        radius: Math.max(
          5,
          (shapeProps.radius || 0) * Math.max(scaleX, scaleY),
        ),
      });
    },
  };

  return (
    <React.Fragment>
      {shapeProps.type === "rect" && <Rect {...props} />}
      {shapeProps.type === "circle" && <Circle {...props} />}
      {shapeProps.type === "triangle" && (
        <RegularPolygon sides={3} {...props} />
      )}
      {isSelected && (
        <Transformer
          ref={trRef}
          boundBoxFunc={(oldBox, newBox) => {
            if (newBox.width < 5 || newBox.height < 5) return oldBox;
            return newBox;
          }}
        />
      )}
    </React.Fragment>
  );
};

export function EcoPoster({ onBack }: Props) {
  const { student, pushToast } = useStore();
  const [desc, setDesc] = useState("");
  const [penColor, setPenColor] = useState("#000000");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [creationMode, setCreationMode] = useState<"draw" | "upload">("draw");
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);

  const [tool, setTool] = useState<Tool>("pen");
  const [lines, setLines] = useState<Stroke[]>([]);
  const [shapes, setShapes] = useState<ShapeProps[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const isDrawing = React.useRef(false);
  const stageRef = React.useRef<any>(null);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setStageSize({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleMouseDown = (e: any) => {
    if (tool === "select") {
      const clickedOnEmpty =
        e.target.getName() === "bg" || e.target === e.target.getStage();
      if (clickedOnEmpty) {
        setSelectedId(null);
      }
      return;
    }

    if (tool === "pen" || tool === "eraser") {
      isDrawing.current = true;
      const pos = e.target.getStage().getPointerPosition();
      setLines([
        ...lines,
        {
          tool,
          color: penColor,
          size: tool === "eraser" ? 20 : 5,
          points: [pos.x, pos.y],
        },
      ]);
    }
  };

  const handleMouseMove = (e: any) => {
    if (!isDrawing.current || tool === "select") return;
    const stage = e.target.getStage();
    const point = stage.getPointerPosition();
    let lastLine = lines[lines.length - 1];
    lastLine.points = lastLine.points.concat([point.x, point.y]);
    lines.splice(lines.length - 1, 1, lastLine);
    setLines(lines.concat());
  };

  const handleMouseUp = () => {
    isDrawing.current = false;
  };

  const addShape = (type: ShapeType) => {
    const id = Date.now().toString();
    const baseObj = {
      id,
      type,
      x: stageSize.width / 2,
      y: stageSize.height / 2,
      fill: penColor,
    };
    let newShape: ShapeProps;
    if (type === "rect") newShape = { ...baseObj, width: 100, height: 100 };
    else if (type === "circle") newShape = { ...baseObj, radius: 50 };
    else newShape = { ...baseObj, radius: 60 }; // triangle

    setShapes([...shapes, newShape]);
    setTool("select");
    setSelectedId(id);
  };

  const clearCanvas = () => {
    setLines([]);
    setShapes([]);
    setSelectedId(null);
  };

  const handleUndo = () => {
    setLines(lines.slice(0, -1));
  };

  const handleRemoveSelected = () => {
    if (selectedId) {
      setShapes(shapes.filter((s) => s.id !== selectedId));
      setSelectedId(null);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImageUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    if (creationMode === "draw" && lines.length === 0 && shapes.length === 0) {
      pushToast("Gambarnya masih kosong, ayo buat gambarmu!", "error");
      return;
    }
    if (creationMode === "upload" && !uploadedImageUrl) {
      pushToast("Silakan upload poster karyamu terlebih dahulu!", "error");
      return;
    }
    if (!desc.trim()) {
      pushToast("Tolong jelaskan makna postermu ya!", "error");
      return;
    }

    setIsSubmitting(true);
    setSelectedId(null); // deselect before export

    // Wait for state to update so transformers are removed
    setTimeout(async () => {
      try {
        let finalDataUrl = uploadedImageUrl;
        if (creationMode === "draw" && stageRef.current) {
          finalDataUrl = stageRef.current.toDataURL({
            pixelRatio: 2,
            mimeType: "image/png",
          });
        }

        if (!finalDataUrl) throw new Error("No image data available");

        await addDoc(collection(db, "gallery_artworks"), {
          productName: `Eco Poster: Bumi Harapanku`,
          productDesc: desc,
          creatorName: student?.fullName || student?.nickname || "Anonim",
          creatorClass: student?.kelas || "",
          category: "Eco Poster Digital",
          imageUrl: finalDataUrl,
          createdAt: new Date().toISOString(),
        });

        await addDoc(collection(db, "posters"), {
          imageUrl: finalDataUrl,
          groupName: student?.fullName || student?.nickname || "Anonim",
          members: [student?.fullName || student?.nickname || "Anonim"],
          explanation: desc,
          timestamp: Date.now(),
        });

        pushToast(
          "Hore! Eco Postermu berhasil dipublikasikan di Galeri Karya!",
          "success",
        );
        onBack();
      } catch (e) {
        console.error(e);
        pushToast("Gagal mengunggah poster", "error");
      } finally {
        setIsSubmitting(false);
      }
    }, 100);
  };

  return (
    <div className="w-full mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <button
        onClick={onBack}
        className="flex items-center gap-1 text-emerald-700 mb-3 hover:text-emerald-900 transition-colors"
        style={{ fontSize: 13, fontWeight: 600 }}
      >
        <ArrowLeft size={16} /> Kembali
      </button>

      <div className="bg-slate-50 border-2 border-slate-200/60 rounded-3xl p-5 md:p-8 shadow-sm">
        <div className="mb-6 text-center">
          <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-3 text-emerald-500 shadow-inner">
            <span className="text-3xl">🎨</span>
          </div>
          <h2 className="text-2xl font-black text-slate-800">
            Eco Poster Digital
          </h2>
          <p className="text-slate-500 font-medium mt-2 text-sm max-w-xl mx-auto">
            Gambarlah poster bertemakan lingkungan atau upload hasil karyamu
            sendiri!
          </p>
        </div>

        <div className="flex gap-4 p-1 bg-slate-200/60 rounded-xl mb-6 border border-slate-200 max-w-sm mx-auto">
          <button
            onClick={() => setCreationMode("draw")}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${creationMode === "draw" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
          >
            <PenTool size={16} /> Gambar Sendiri
          </button>
          <button
            onClick={() => setCreationMode("upload")}
            className={`flex-1 py-2 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2 ${creationMode === "upload" ? "bg-white text-slate-800 shadow-sm" : "text-slate-500 hover:text-slate-800"}`}
          >
            <UploadCloud size={16} /> Upload Karya
          </button>
        </div>

        <div className="flex flex-col xl:flex-row gap-6">
          <div className="flex-1">
            {creationMode === "draw" ? (
              <>
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 bg-white p-3 rounded-2xl border-2 border-slate-200 shadow-sm gap-4">
                  <div className="flex gap-2 items-center overflow-x-auto">
                    <button
                      onClick={() => setTool("pen")}
                      className={`p-2 rounded-xl flex items-center justify-center transition-all ${tool === "pen" ? "bg-emerald-100 text-emerald-600 border-2 border-emerald-300" : "bg-slate-50 text-slate-500 border-2 border-transparent hover:bg-slate-100 whitespace-nowrap"}`}
                    >
                      <PenTool size={20} />
                    </button>
                    <button
                      onClick={() => setTool("eraser")}
                      className={`p-2 rounded-xl flex items-center justify-center transition-all ${tool === "eraser" ? "bg-emerald-100 text-emerald-600 border-2 border-emerald-300" : "bg-slate-50 text-slate-500 border-2 border-transparent hover:bg-slate-100 whitespace-nowrap"}`}
                    >
                      <Eraser size={20} />
                    </button>
                    <button
                      onClick={() => setTool("select")}
                      className={`p-2 rounded-xl flex items-center justify-center transition-all ${tool === "select" ? "bg-emerald-100 text-emerald-600 border-2 border-emerald-300" : "bg-slate-50 text-slate-500 border-2 border-transparent hover:bg-slate-100 whitespace-nowrap"}`}
                    >
                      <MousePointer2 size={20} />
                    </button>

                    <div className="w-px h-8 bg-slate-200 mx-1 shrink-0" />

                    <div className="flex items-center gap-1 shrink-0 bg-slate-50 p-1.5 rounded-xl border-2 border-slate-100">
                      <span className="text-xs font-bold text-slate-400 mr-1">
                        <Shapes size={14} className="inline mr-1" />
                      </span>
                      <button
                        onClick={() => addShape("circle")}
                        className="w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-200 flex items-center justify-center hover:border-emerald-400 hover:text-emerald-500"
                      >
                        〇
                      </button>
                      <button
                        onClick={() => addShape("rect")}
                        className="w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-200 flex items-center justify-center hover:border-emerald-400 hover:text-emerald-500"
                      >
                        <div className="w-4 h-4 border-2 border-current"></div>
                      </button>
                      <button
                        onClick={() => addShape("triangle")}
                        className="w-8 h-8 rounded-lg bg-white shadow-sm border border-slate-200 flex items-center justify-center hover:border-emerald-400 hover:text-emerald-500"
                      >
                        △
                      </button>
                    </div>

                    <div className="w-px h-8 bg-slate-200 mx-1 shrink-0" />

                    <div className="flex items-center shrink-0 w-8 h-8 overflow-hidden rounded-full border-2 border-slate-300 shadow-sm cursor-pointer relative">
                      <input
                        type="color"
                        value={penColor}
                        onChange={(e) => setPenColor(e.target.value)}
                        className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 items-center">
                    {selectedId && (
                      <button
                        onClick={handleRemoveSelected}
                        className="px-3 py-1.5 rounded-xl bg-red-50 text-red-600 border-2 border-red-100 flex items-center gap-1 text-sm font-bold hover:bg-red-100"
                      >
                        <Trash2 size={16} /> Hapus Bentuk
                      </button>
                    )}
                    <button
                      onClick={handleUndo}
                      className="p-2 rounded-xl border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                      title="Batal (Undo)"
                    >
                      <RotateCcw size={20} />
                    </button>
                    <button
                      onClick={clearCanvas}
                      className="p-2 rounded-xl border-2 border-slate-200 flex items-center justify-center text-slate-500 hover:text-red-500 hover:bg-red-50 hover:border-red-200"
                      title="Hapus Semua"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                <div
                  ref={containerRef}
                  className="w-full h-[60vh] md:h-[500px] border-4 border-slate-200 rounded-2xl bg-white relative overflow-hidden"
                >
                  {stageSize.width > 0 && (
                    <Stage
                      width={stageSize.width}
                      height={stageSize.height}
                      onMouseDown={handleMouseDown}
                      onMousemove={handleMouseMove}
                      onMouseup={handleMouseUp}
                      onTouchStart={handleMouseDown}
                      onTouchMove={handleMouseMove}
                      onTouchEnd={handleMouseUp}
                      ref={stageRef}
                      className={
                        tool === "pen"
                          ? "cursor-crosshair"
                          : tool === "eraser"
                            ? "cursor-cell"
                            : "cursor-default"
                      }
                    >
                      <Layer>
                        {/* Background rectangle to allow clicking on empty space */}
                        <Rect
                          x={0}
                          y={0}
                          width={stageSize.width}
                          height={stageSize.height}
                          fill="white"
                          name="bg"
                        />

                        {lines.map((line, i) => (
                          <Line
                            key={i}
                            points={line.points}
                            stroke={
                              line.tool === "eraser" ? "white" : line.color
                            }
                            strokeWidth={line.size}
                            tension={0.5}
                            lineCap="round"
                            lineJoin="round"
                            globalCompositeOperation={
                              line.tool === "eraser"
                                ? "destination-out"
                                : "source-over"
                            }
                          />
                        ))}

                        {shapes.map((shape) => (
                          <ShapeElement
                            key={shape.id}
                            shapeProps={shape}
                            isSelected={shape.id === selectedId}
                            onSelect={() => {
                              if (tool === "select") {
                                setSelectedId(shape.id);
                              }
                            }}
                            onChange={(newAttrs: any) => {
                              const newShapes = shapes.map((s) => {
                                if (s.id === shape.id) {
                                  return newAttrs;
                                }
                                return s;
                              });
                              setShapes(newShapes);
                            }}
                          />
                        ))}
                      </Layer>
                    </Stage>
                  )}
                </div>
              </>
            ) : (
              <div className="w-full h-[60vh] md:h-[500px] border-4 border-dashed border-slate-300 hover:border-emerald-400 hover:bg-emerald-50/50 transition-colors rounded-2xl bg-white relative overflow-hidden flex flex-col items-center justify-center p-6 text-center">
                {uploadedImageUrl ? (
                  <>
                    <img
                      src={uploadedImageUrl}
                      alt="Uploaded preview"
                      className="w-full h-full object-contain mb-4 rounded-lg"
                    />
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                      <label className="bg-white border-2 border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold shadow-sm cursor-pointer hover:bg-slate-50 transition-colors flex items-center gap-2">
                        <UploadCloud size={16} /> Ganti Gambar
                        <input
                          type="file"
                          accept="image/png, image/jpeg, image/webp"
                          className="hidden"
                          onChange={handleFileUpload}
                        />
                      </label>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-4 shadow-inner">
                      <ImageIcon size={40} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-700 mb-2">
                      Upload Poster Karyamu
                    </h3>
                    <p className="text-slate-500 mb-6 max-w-sm">
                      Pilih file gambar poster yang sudah kamu buat (JPG, PNG,
                      WebP). Maksimal 5MB ya!
                    </p>
                    <label className="btn-3d bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 cursor-pointer shadow-[0_4px_0_1px_#047857]">
                      <UploadCloud size={20} className="fill-white" /> Pilih
                      File Gambar
                      <input
                        type="file"
                        accept="image/png, image/jpeg, image/webp"
                        className="hidden"
                        onChange={handleFileUpload}
                      />
                    </label>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="w-full xl:w-80 flex flex-col justify-end xl:h-[590px]">
            <label className="font-bold text-slate-700 block mb-2 text-sm">
              Ceritakan tentang karyamu:
            </label>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              placeholder="Contoh: Mengapa kamu menggambar ini? Apa maknanya bagi alam?"
              className="w-full xl:flex-1 h-32 xl:h-auto p-4 border-2 border-slate-200 rounded-xl bg-white text-slate-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 focus:border-emerald-500 resize-none mb-4"
            />
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !desc.trim()}
              className="w-full btn-3d bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 text-lg shadow-[0_6px_0_1px_#047857] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-[0_6px_0_1px_#047857] flex-shrink-0"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin w-6 h-6" />
              ) : (
                <>
                  <Send className="w-5 h-5 fill-white" /> Kirim Poster
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
