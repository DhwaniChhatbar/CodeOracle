// frontend/src/components/DependencyGraph.jsx

import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  MarkerType,
  useNodesState,
  useEdgesState,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import {
  getDependencyGraph,
} from "../services/api";

import DependencyMatrix from "./DependencyMatrix";

function DependencyGraph({
  projectId,
}) {
  const [mode, setMode] = useState("graph");

  const [graphData, setGraphData] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [selectedNode, setSelectedNode] =
    useState(null);

  const [nodes, setNodes, onNodesChange] =
    useNodesState([]);

  const [edges, setEdges, onEdgesChange] =
    useEdgesState([]);

  useEffect(() => {
    let cancelled = false;

    async function loadGraph() {
      if (!projectId) {
        setLoading(false);
        setError(
          "No project ID was provided."
        );
        return;
      }

      try {
        setLoading(true);
        setError("");

        const result =
          await getDependencyGraph(
            projectId
          );

        if (!cancelled) {
          setGraphData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message ||
              "Unable to load dependency graph."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadGraph();

    return () => {
      cancelled = true;
    };
  }, [projectId]);

  const sourceNodes = useMemo(() => {
    return graphData?.nodes || [];
  }, [graphData]);

  const sourceEdges = useMemo(() => {
    return graphData?.edges || [];
  }, [graphData]);

  useEffect(() => {
    if (!sourceNodes.length) {
      setNodes([]);
      setEdges([]);
      return;
    }

    const columns = Math.max(
      1,
      Math.ceil(
        Math.sqrt(sourceNodes.length)
      )
    );

    const nextNodes =
      sourceNodes.map(
        (item, index) => {
          const id = String(
            item.id ??
              item.name ??
              `node-${index}`
          );

          const label =
            item.label ??
            item.name ??
            item.id ??
            `Module ${index + 1}`;

          return {
            id,

            position: {
              x:
                (index % columns) *
                240,

              y:
                Math.floor(
                  index / columns
                ) *
                150,
            },

            data: {
              label,
            },

            draggable: true,

            style: {
              width: 180,
              padding: "11px 13px",
              border:
                "1px solid #dbe3ed",
              borderRadius: 8,
              background: "#ffffff",
              color: "#111827",
              fontSize: 11,
              fontWeight: 600,
              boxShadow:
                "0 4px 14px rgba(15,23,42,0.07)",
            },
          };
        }
      );

    const nextEdges =
      sourceEdges.map(
        (item, index) => {
          const source =
            String(item.source);

          const target =
            String(item.target);

          return {
            id:
              item.id ||
              `${source}-${target}-${index}`,

            source,
            target,

            type: "smoothstep",

            animated:
              Boolean(item.animated),

            markerEnd: {
              type:
                MarkerType.ArrowClosed,
            },

            label:
              item.label ||
              item.type ||
              "",

            style: {
              stroke: "#94a3b8",
              strokeWidth: 1.5,
            },

            labelStyle: {
              fill: "#64748b",
              fontSize: 8,
            },
          };
        }
      );

    setNodes(nextNodes);
    setEdges(nextEdges);
  }, [
    sourceNodes,
    sourceEdges,
    setNodes,
    setEdges,
  ]);

  useEffect(() => {
    const query =
      search
        .trim()
        .toLowerCase();

    setNodes((current) =>
      current.map((node) => {
        const label =
          String(
            node.data?.label || ""
          ).toLowerCase();

        const matched =
          query.length > 0 &&
          label.includes(query);

        return {
          ...node,

          style: {
            ...node.style,

            border:
              matched
                ? "2px solid #2563eb"
                : "1px solid #dbe3ed",

            boxShadow:
              matched
                ? "0 0 0 4px rgba(37,99,235,0.12)"
                : "0 4px 14px rgba(15,23,42,0.07)",
          },
        };
      })
    );
  }, [search, setNodes]);

  const handleNodeClick =
    useCallback(
      (_, node) => {
        setSelectedNode(node);
      },
      []
    );

  const stats = useMemo(() => {
    const connected = new Set();

    sourceEdges.forEach((edge) => {
      connected.add(
        String(edge.source)
      );

      connected.add(
        String(edge.target)
      );
    });

    return {
      nodes: sourceNodes.length,
      edges: sourceEdges.length,
      isolated: Math.max(
        0,
        sourceNodes.length -
          connected.size
      ),
    };
  }, [
    sourceNodes,
    sourceEdges,
  ]);

  if (
    loading &&
    mode === "graph"
  ) {
    return (
      <div className="dependency-panel">
        <div className="dependency-loading">
          <div className="dependency-spinner" />

          <h3>
            Building dependency graph
          </h3>

          <p>
            Analyzing modules and relationships...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="dependency-panel">
      <div className="dependency-header">
        <div>
          <h2>
            Dependency Intelligence
          </h2>

          <p>
            Visualize how modules depend
            on each other.
          </p>
        </div>

        <div className="dependency-stats">
          <div>
            <strong>
              {stats.nodes}
            </strong>

            <span>
              Modules
            </span>
          </div>

          <div>
            <strong>
              {stats.edges}
            </strong>

            <span>
              Dependencies
            </span>
          </div>

          <div>
            <strong>
              {stats.isolated}
            </strong>

            <span>
              Isolated
            </span>
          </div>
        </div>
      </div>

      <div className="dependency-tabs">
        <button
          className={
            mode === "graph"
              ? "active"
              : ""
          }
          onClick={() =>
            setMode("graph")
          }
        >
          Graph
        </button>

        <button
          className={
            mode === "matrix"
              ? "active"
              : ""
          }
          onClick={() =>
            setMode("matrix")
          }
        >
          Matrix
        </button>
      </div>

      {mode === "graph" && (
        <>
          {error ? (
            <div className="dependency-error">
              <h3>
                Dependency graph unavailable
              </h3>

              <p>
                {error}
              </p>
            </div>
          ) : (
            <>
              <div className="dependency-toolbar">
                <div className="dependency-search">
                  <span>
                    🔍
                  </span>

                  <input
                    value={search}
                    onChange={(event) =>
                      setSearch(
                        event.target.value
                      )
                    }
                    placeholder="Search modules..."
                  />
                </div>

                <span className="dependency-help">
                  Scroll = zoom · Drag = pan ·
                  Click = inspect
                </span>
              </div>

              <div className="dependency-canvas">
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  onNodesChange={
                    onNodesChange
                  }
                  onEdgesChange={
                    onEdgesChange
                  }
                  onNodeClick={
                    handleNodeClick
                  }
                  fitView
                  fitViewOptions={{
                    padding: 0.2,
                    duration: 500,
                  }}
                  minZoom={0.1}
                  maxZoom={2}
                  nodesDraggable
                  nodesConnectable={false}
                  elementsSelectable
                  zoomOnScroll
                  panOnDrag
                  zoomOnPinch
                  preventScrolling={false}
                >
                  <Background
                    gap={20}
                    size={1}
                    color="#e2e8f0"
                  />

                  <Controls />

                  <MiniMap
                    pannable
                    zoomable
                  />
                </ReactFlow>
              </div>

              {selectedNode && (
                <div className="selected-module">
                  <div>
                    <small>
                      Selected module
                    </small>

                    <strong>
                      {
                        selectedNode
                          .data
                          ?.label
                      }
                    </strong>
                  </div>

                  <button
                    onClick={() =>
                      setSelectedNode(
                        null
                      )
                    }
                  >
                    Close
                  </button>
                </div>
              )}
            </>
          )}
        </>
      )}

      {mode === "matrix" && (
        <DependencyMatrix
          projectId={projectId}
        />
      )}
    </div>
  );
}

export default DependencyGraph;