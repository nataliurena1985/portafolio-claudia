import { useMemo, useState } from "react";
import { Box, Chip, Paper, Step, StepLabel, Stepper, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { FaFolderOpen } from "react-icons/fa";
import { profile } from "../data/profile";

const columns = [
  { field: "title", headerName: "Proyecto", flex: 1.4, minWidth: 220 },
  { field: "type", headerName: "Tipo", width: 110 },
  { field: "year", headerName: "Año", width: 100, type: "number" },
  {
    field: "stack",
    headerName: "Stack",
    flex: 1.6,
    minWidth: 260,
    renderCell: (params) => (
      <Box sx={{ display: "flex", gap: 0.75, flexWrap: "wrap", py: 1 }}>
        {(params.row.stackTags || []).map((t) => (
          <Chip
            key={t}
            label={t}
            size="small"
            sx={{
              bgcolor: "rgba(154,140,255,0.14)",
              color: "#efeaff",
              border: "1px solid rgba(154,140,255,0.25)",
              fontFamily: '"JetBrains Mono", ui-monospace, monospace',
              fontSize: "0.7rem",
            }}
          />
        ))}
      </Box>
    ),
  },
];

export default function Projects() {
  const [selectedId, setSelectedId] = useState(profile.projects[0]?.title || "");

  const rows = useMemo(
    () =>
      profile.projects.map((p) => ({
        id: p.title,
        title: p.title,
        type: p.type || "Data",
        year: p.year || 2024,
        stack: (p.tags || []).join(", "),
        stackTags: p.tags || [],
      })),
    []
  );

  const selected = profile.projects.find((p) => p.title === selectedId) || profile.projects[0];

  return (
    <section className="section section--alt" id="proyectos">
      <div className="container">
        <p className="section__eyebrow">Trabajo</p>
        <h2 className="section__title">Proyectos personales</h2>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 1.5, md: 2 },
            mb: 3,
            background: "linear-gradient(180deg, rgba(35, 32, 72, 0.95) 0%, rgba(22, 20, 50, 0.96) 100%)",
            border: "1px solid rgba(170,160,255,0.16)",
            borderRadius: 3,
          }}
        >
          <Typography sx={{ color: "#f7f6ff", fontWeight: 600, mb: 1.5 }}>
            Proyectos (filtrar / ordenar por stack, año y tipo)
          </Typography>
          <Box sx={{ width: "100%" }}>
            <DataGrid
              rows={rows}
              columns={columns}
              autoHeight
              getRowHeight={() => "auto"}
              disableRowSelectionOnClick={false}
              onRowClick={(params) => setSelectedId(String(params.id))}
              initialState={{
                pagination: { paginationModel: { pageSize: 5, page: 0 } },
                sorting: { sortModel: [{ field: "year", sort: "desc" }] },
              }}
              pageSizeOptions={[5, 10]}
              sx={{
                border: "none",
                color: "#ece9ff",
                fontFamily: "Inter, sans-serif",
                "& .MuiDataGrid-columnHeaders": {
                  backgroundColor: "rgba(154,140,255,0.1)",
                  borderBottom: "1px solid rgba(170,160,255,0.18)",
                },
                "& .MuiDataGrid-columnHeaderTitle": { fontWeight: 700, color: "#f3f1ff" },
                "& .MuiDataGrid-cell": {
                  borderBottom: "1px solid rgba(170,160,255,0.1)",
                  alignItems: "flex-start",
                  py: 1,
                },
                "& .MuiDataGrid-row:hover": { backgroundColor: "rgba(154,140,255,0.08)" },
                "& .MuiDataGrid-row.Mui-selected": { backgroundColor: "rgba(154,140,255,0.14)" },
                "& .MuiDataGrid-row.Mui-selected:hover": { backgroundColor: "rgba(154,140,255,0.18)" },
                "& .MuiDataGrid-footerContainer": { borderTop: "1px solid rgba(170,160,255,0.18)" },
                "& .MuiTablePagination-root, & .MuiIconButton-root, & .MuiSvgIcon-root": { color: "#d8d2f2" },
                "& .MuiDataGrid-toolbarContainer .MuiButton-root": { color: "#d8d2f2" },
              }}
            />
          </Box>
          <Typography sx={{ color: "#b8b2d8", fontSize: "0.82rem", mt: 1.2 }}>
            Tip: hacé clic en una fila para ver el detalle abajo.
          </Typography>
        </Paper>

        {selected && (
          <article className="project-card card" style={{ maxWidth: 980 }}>
            <div className="project-card__top">
              <span className="project-card__icon">
                <FaFolderOpen />
              </span>
              <div>
                <h3 className="project-card__title">{selected.title}</h3>
                <p style={{ color: "#b8b2d8", fontSize: "0.86rem", marginTop: 4 }}>
                  {selected.type} · {selected.year}
                </p>
              </div>
            </div>

            <p className="project-card__desc">{selected.description}</p>
            <ul className="project-card__bullets">
              {selected.bullets.map((b, i) => (
                <li key={i}>{b}</li>
              ))}
            </ul>

            {selected.pipeline && (
              <Box sx={{ mb: 2.5, mt: 0.5 }}>
                <Typography sx={{ color: "#f3f1ff", fontWeight: 600, mb: 1.5, fontFamily: "Inter, sans-serif" }}>
                  Pipeline ETL
                </Typography>
                <Stepper alternativeLabel activeStep={selected.pipeline.length - 1}>
                  {selected.pipeline.map((label) => (
                    <Step key={label} completed>
                      <StepLabel
                        sx={{
                          "& .MuiStepLabel-label": { color: "#d8d2f2", fontFamily: "Inter, sans-serif", fontWeight: 500 },
                          "& .MuiStepLabel-label.Mui-completed": { color: "#efeaff" },
                          "& .MuiStepIcon-root": { color: "rgba(154,140,255,0.35)" },
                          "& .MuiStepIcon-root.Mui-completed": { color: "#9a8cff" },
                          "& .MuiStepIcon-text": { fill: "#120f26", fontWeight: 700 },
                        }}
                      >
                        {label}
                      </StepLabel>
                    </Step>
                  ))}
                </Stepper>
              </Box>
            )}

            <div className="project-card__tags">
              {selected.tags.map((t) => (
                <span className="tag tag--soft" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
