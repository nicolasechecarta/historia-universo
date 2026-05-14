const width = window.innerWidth;
const height = window.innerHeight * 0.8;

const svg = d3.select("#timeline");
const g = svg.append("g");

const tooltip = d3.select("#tooltip");

// Escala logarítmica
const scale = d3.scaleLog()
  .domain([1, 13.8e9])
  .range([100, width - 100]);

const layers = {
  cosmos: 100,
  tierra: 200,
  vida: 300,
  humanidad: 400
};

const colors = {
  cosmos: "#9b5cff",
  tierra: "#f4b942",
  vida: "#4cd964",
  humanidad: "#4f7cff"
};

let activeLayers = {
  cosmos: true,
  tierra: true,
  vida: true,
  humanidad: true
};

// Datos ampliables
const events = [
  {name:"Big Bang", year:13.8e9, layer:"cosmos", desc:"Origen del universo"},
  {name:"Vía Láctea", year:13.6e9, layer:"cosmos", desc:"Nuestra galaxia"},
  {name:"Sol", year:4.6e9, layer:"tierra", desc:"Nacimiento del sistema solar"},
  {name:"Tierra", year:4.54e9, layer:"tierra", desc:"Formación terrestre"},
  {name:"Vida", year:3.7e9, layer:"vida", desc:"Primeros organismos"},
  {name:"Oxigenación", year:2.4e9, layer:"vida", desc:"Cambio atmosférico"},
  {name:"Explosión Cámbrica", year:541e6, layer:"vida", desc:"Diversificación"},
  {name:"Dinosaurios", year:230e6, layer:"vida", desc:"Dominio reptiliano"},
  {name:"Extinción K-Pg", year:66e6, layer:"vida", desc:"Impacto y extinción"},
  {name:"Homo sapiens", year:300000, layer:"humanidad", desc:"Humanos modernos"},
  {name:"Agricultura", year:12000, layer:"humanidad", desc:"Inicio civilización"},
  {name:"Revolución Industrial", year:250, layer:"humanidad", desc:"Cambio global"},
];

// UI botones
const controlDiv = d3.select("#controls");

Object.keys(layers).forEach(layer => {
  controlDiv.append("button")
    .text(layer)
    .classed("active", true)
    .on("click", function() {
      activeLayers[layer] = !activeLayers[layer];
      d3.select(this).classed("active", activeLayers[layer]);
      draw();
    });
});

// Zoom & pan
const zoom = d3.zoom()
  .scaleExtent([0.5, 20])
  .on("zoom", (event) => {
    g.attr("transform", event.transform);
  });

svg.call(zoom);

// Draw
function draw() {
  g.selectAll("*").remove();

  events.forEach(e => {
    if (!activeLayers[e.layer]) return;

    const x = scale(e.year);
    const y = layers[e.layer];

    g.append("circle")
      .attr("cx", x)
      .attr("cy", y)
      .attr("r", 6)
      .attr("fill", colors[e.layer])
      .attr("class", "event")
      .on("mousemove", (event) => {
        tooltip
          .classed("hidden", false)
          .style("left", event.pageX + 10 + "px")
          .style("top", event.pageY + "px")
          .html(`<b>${e.name}</b><br>${e.desc}<br><br>${formatYears(e.year)}`);
      })
      .on("mouseout", () => {
        tooltip.classed("hidden", true);
      });

    g.append("text")
      .attr("x", x)
      .attr("y", y - 12)
      .attr("text-anchor", "middle")
      .attr("font-size", "10px")
      .text(e.name);
  });
}

function formatYears(y) {
  if (y > 1e9) return (y/1e9).toFixed(1) + " mil millones de años";
  if (y > 1e6) return (y/1e6).toFixed(0) + " millones de años";
  if (y > 1000) return (y/1000).toFixed(0) + " mil años";
  return y + " años";
}

draw();