import { useEffect, useMemo, useRef, useState } from "react";

const lanes = [
  { id: "todo", label: "To Do" },
  { id: "inprogress", label: "In Progress" },
  { id: "blocked", label: "Blocked" },
  { id: "done", label: "Done" },
];

const laneWidth = 260;
const laneGap = 24;
const cardWidth = 220;
const cardHeight = 88;
const canvasWidth = 1180;
const canvasHeight = 520;

const getLaneX = (index) => 24 + index * (laneWidth + laneGap);

const buildLayout = (tasks, prev) => {
  const next = {};
  lanes.forEach((lane, laneIndex) => {
    const laneTasks = tasks.filter((task) => task.status === lane.id);
    laneTasks.forEach((task, index) => {
      next[task.id] = prev?.[task.id] || {
        x: getLaneX(laneIndex) + 20,
        y: 70 + index * (cardHeight + 14),
      };
    });
  });
  return next;
};

const CanvasBoard = ({ tasks, onMoveTask }) => {
  const canvasRef = useRef(null);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [positions, setPositions] = useState({});
  const [dragState, setDragState] = useState(null);
  const [panState, setPanState] = useState(null);

  useEffect(() => {
    setPositions((prev) => buildLayout(tasks, prev));
  }, [tasks]);

  const taskById = useMemo(() => {
    const map = {};
    tasks.forEach((task) => {
      map[task.id] = task;
    });
    return map;
  }, [tasks]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const appRoot = canvas.closest(".app") || document.documentElement;
    const styles = getComputedStyle(appRoot);
    const laneFill = styles.getPropertyValue("--canvas-lane").trim() || "rgba(255,255,255,0.65)";
    const laneStroke = styles.getPropertyValue("--canvas-line").trim() || "rgba(130,145,155,0.3)";
    const laneText = styles.getPropertyValue("--canvas-text").trim() || "#3f4a4f";
    const cardFill = styles.getPropertyValue("--canvas-card").trim() || "#ffffff";
    const cardSubText = styles.getPropertyValue("--canvas-subtext").trim() || "#5e6d73";

    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(offset.x, offset.y);
    ctx.scale(zoom, zoom);

    lanes.forEach((lane, index) => {
      const x = getLaneX(index);
      ctx.fillStyle = laneFill;
      ctx.strokeStyle = laneStroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, 20, laneWidth, canvasHeight - 60, 14);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = laneText;
      ctx.font = "600 14px Space Grotesk";
      ctx.fillText(lane.label, x + 14, 46);
    });

    tasks.forEach((task) => {
      const pos = positions[task.id];
      if (!pos) {
        return;
      }

      ctx.fillStyle = cardFill;
      ctx.strokeStyle = laneStroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(pos.x, pos.y, cardWidth, cardHeight, 12);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = laneText;
      ctx.font = "600 13px Space Grotesk";
      ctx.fillText(task.title.slice(0, 28), pos.x + 10, pos.y + 24);

      ctx.fillStyle = cardSubText;
      ctx.font = "500 11px Space Grotesk";
      ctx.fillText(`${task.assignee} | ${task.priority}`, pos.x + 10, pos.y + 42);
      ctx.fillText(`Due ${task.dueDate}`, pos.x + 10, pos.y + 58);
      ctx.fillText(task.id, pos.x + 10, pos.y + 74);
    });

    ctx.restore();
  }, [tasks, positions, zoom, offset]);

  const toWorldPoint = (clientX, clientY) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const x = (clientX - rect.left - offset.x) / zoom;
    const y = (clientY - rect.top - offset.y) / zoom;
    return { x, y };
  };

  const findTaskAtPoint = (point) => {
    for (let i = tasks.length - 1; i >= 0; i -= 1) {
      const task = tasks[i];
      const pos = positions[task.id];
      if (!pos) {
        continue;
      }
      const withinX = point.x >= pos.x && point.x <= pos.x + cardWidth;
      const withinY = point.y >= pos.y && point.y <= pos.y + cardHeight;
      if (withinX && withinY) {
        return { task, pos };
      }
    }
    return null;
  };

  const onMouseDown = (event) => {
    const point = toWorldPoint(event.clientX, event.clientY);
    const hit = findTaskAtPoint(point);

    if (hit) {
      setDragState({
        id: hit.task.id,
        dx: point.x - hit.pos.x,
        dy: point.y - hit.pos.y,
      });
      return;
    }

    setPanState({ x: event.clientX, y: event.clientY });
  };

  const onMouseMove = (event) => {
    if (dragState) {
      const point = toWorldPoint(event.clientX, event.clientY);
      setPositions((prev) => ({
        ...prev,
        [dragState.id]: {
          x: point.x - dragState.dx,
          y: point.y - dragState.dy,
        },
      }));
      return;
    }

    if (panState) {
      const dx = event.clientX - panState.x;
      const dy = event.clientY - panState.y;
      setOffset((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
      setPanState({ x: event.clientX, y: event.clientY });
    }
  };

  const onMouseUp = () => {
    if (dragState) {
      const pos = positions[dragState.id];
      const centerX = pos.x + cardWidth / 2;
      const laneIndex = Math.floor((centerX - 24) / (laneWidth + laneGap));
      const lane = lanes[laneIndex];
      const task = taskById[dragState.id];

      if (lane && task && lane.id !== task.status) {
        onMoveTask(task.id, lane.id);
      }
    }

    setDragState(null);
    setPanState(null);
  };

  const onWheel = (event) => {
    event.preventDefault();
    setZoom((prev) => {
      const next = prev + (event.deltaY < 0 ? 0.08 : -0.08);
      return Math.max(0.7, Math.min(1.8, Number(next.toFixed(2))));
    });
  };

  return (
    <section className="panel canvas-panel">
      <div className="canvas-head">
        <h2>Canvas Mode</h2>
        <div className="canvas-actions">
          <button className="secondary-btn" onClick={() => setOffset({ x: 0, y: 0 })}>Center</button>
          <button className="secondary-btn" onClick={() => setZoom(1)}>Reset Zoom</button>
          <label>
            Zoom
            <input
              type="range"
              min="0.7"
              max="1.8"
              step="0.1"
              value={zoom}
              onChange={(event) => setZoom(Number(event.target.value))}
            />
          </label>
        </div>
      </div>

      <p className="canvas-help">Drag cards across lanes to change status. Drag empty space to pan. Use wheel or slider to zoom.</p>

      <div className="canvas-wrap">
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
          onWheel={onWheel}
        />
      </div>
    </section>
  );
};

export default CanvasBoard;