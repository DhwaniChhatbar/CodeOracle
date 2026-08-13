import React, {
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  getDependencyMatrix,
} from "../api";

function DependencyMatrix({
  projectId,
}) {
  const [data, setData] = useState(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [search, setSearch] =
    useState("");

  const [
    selectedModule,
    setSelectedModule,
  ] = useState(null);


  /* ========================================================
     LOAD MATRIX
     ======================================================== */

  useEffect(() => {
    let cancelled = false;

    async function loadMatrix() {
      if (!projectId) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError("");

        const result =
          await getDependencyMatrix(
            projectId
          );

        if (!cancelled) {
          setData(result);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err.message ||
              "Failed to load dependency matrix."
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadMatrix();

    return () => {
      cancelled = true;
    };
  }, [projectId]);


  /* ========================================================
     NORMALIZE DATA
     ======================================================== */

  const modules = useMemo(() => {
    if (!data) return [];

    return (
      data.modules ||
      data.labels ||
      data.nodes?.map(
        (node) =>
          node.label ||
          node.name ||
          node.id
      ) ||
      []
    );
  }, [data]);


  const matrix = useMemo(() => {
    if (!data) return [];

    return data.matrix || [];
  }, [data]);


  /* ========================================================
     FILTER MODULES
     ======================================================== */

  const visibleIndexes =
    useMemo(() => {
      const query =
        search
          .trim()
          .toLowerCase();

      if (!query) {
        return modules.map(
          (_, index) => index
        );
      }

      return modules
        .map((name, index) => ({
          name,
          index,
        }))
        .filter((item) =>
          String(item.name)
            .toLowerCase()
            .includes(query)
        )
        .map(
          (item) => item.index
        );
    }, [modules, search]);


  /* ========================================================
     DEPENDENCY COUNT
     ======================================================== */

  const dependencyCount =
    useMemo(() => {
      let count = 0;

      matrix.forEach((row) => {
        if (!Array.isArray(row)) {
          return;
        }

        row.forEach((value) => {
          if (Number(value) > 0) {
            count += 1;
          }
        });
      });

      return count;
    }, [matrix]);


  /* ========================================================
     LOADING
     ======================================================== */

  if (loading) {
    return (
      <div className="dependency-matrix-card">
        <div className="matrix-header">
          <div>
            <h2>Dependency Matrix</h2>

            <p>
              Loading module relationships...
            </p>
          </div>

          <div className="matrix-spinner" />
        </div>
      </div>
    );
  }


  /* ========================================================
     ERROR
     ======================================================== */

  if (error) {
    return (
      <div className="dependency-matrix-card">
        <div className="matrix-error">
          <div className="matrix-error-icon">
            !
          </div>

          <div>
            <h3>
              Unable to load matrix
            </h3>

            <p>
              {error}
            </p>
          </div>
        </div>
      </div>
    );
  }


  /* ========================================================
     EMPTY
     ======================================================== */

  if (!modules.length) {
    return (
      <div className="dependency-matrix-card">
        <div className="matrix-empty">
          <h3>
            No dependency data
          </h3>

          <p>
            Dependency analysis has not
            produced a matrix yet.
          </p>
        </div>
      </div>
    );
  }


  /* ========================================================
     RENDER
     ======================================================== */

  return (
    <div className="dependency-matrix-card">

      {/* HEADER */}

      <div className="matrix-header">

        <div>
          <h2>
            Dependency Matrix
          </h2>

          <p>
            Each cell represents a dependency
            between two modules.
          </p>
        </div>

        <div className="matrix-stat">
          <strong>
            {dependencyCount}
          </strong>

          <span>
            relationships
          </span>
        </div>

      </div>


      {/* CONTROLS */}

      <div className="matrix-controls">

        <div className="matrix-search">

          <span>
            🔍
          </span>

          <input
            type="text"
            placeholder="Search modules..."
            value={search}
            onChange={(event) =>
              setSearch(
                event.target.value
              )
            }
          />

        </div>

        <div className="matrix-result-count">
          {visibleIndexes.length} of{" "}
          {modules.length} modules
        </div>

      </div>


      {/* MATRIX */}

      <div className="matrix-scroll">

        <table className="dependency-table">

          <thead>

            <tr>

              <th className="matrix-corner">
                Module
              </th>

              {visibleIndexes.map(
                (columnIndex) => (
                  <th
                    key={columnIndex}
                    className={
                      selectedModule ===
                      columnIndex
                        ? "selected"
                        : ""
                    }
                    title={
                      modules[
                        columnIndex
                      ]
                    }
                  >
                    <span>
                      {
                        modules[
                          columnIndex
                        ]
                      }
                    </span>
                  </th>
                )
              )}

            </tr>

          </thead>


          <tbody>

            {visibleIndexes.map(
              (rowIndex) => (

                <tr
                  key={rowIndex}
                  className={
                    selectedModule ===
                    rowIndex
                      ? "selected-row"
                      : ""
                  }
                >

                  <th
                    className={
                      selectedModule ===
                      rowIndex
                        ? "selected"
                        : ""
                    }
                    onClick={() =>
                      setSelectedModule(
                        rowIndex
                      )
                    }
                    title={
                      modules[rowIndex]
                    }
                  >
                    {
                      modules[
                        rowIndex
                      ]
                    }
                  </th>


                  {visibleIndexes.map(
                    (columnIndex) => {

                      const value =
                        Number(
                          matrix?.[
                            rowIndex
                          ]?.[
                            columnIndex
                          ] || 0
                        );

                      const isSelected =
                        selectedModule ===
                        rowIndex ||
                        selectedModule ===
                        columnIndex;

                      return (
                        <td
                          key={
                            columnIndex
                          }
                          className={[
                            value > 0
                              ? "dependency-cell"
                              : "empty-cell",

                            isSelected
                              ? "highlighted"
                              : "",
                          ].join(" ")}
                          onClick={() =>
                            value > 0 &&
                            setSelectedModule(
                              rowIndex
                            )
                          }
                          title={`${modules[rowIndex]} → ${modules[columnIndex]}`}
                        >
                          {value > 0
                            ? value
                            : ""}
                        </td>
                      );
                    }
                  )}

                </tr>

              )
            )}

          </tbody>

        </table>

      </div>


      {/* LEGEND */}

      <div className="matrix-legend">

        <div>
          <span className="legend-dot empty">
            ·
          </span>

          No dependency
        </div>

        <div>
          <span className="legend-dot dependency">
            1
          </span>

          Dependency
        </div>

        <div>
          <span className="legend-dot strong">
            2+
          </span>

          Multiple relationships
        </div>

      </div>

    </div>
  );
}

export default DependencyMatrix;