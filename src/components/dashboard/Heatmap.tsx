import { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { useData } from '../../contexts/DataContext';

export function Heatmap() {
  const svgRef = useRef<SVGSVGElement>(null);
  const { zones } = useData();

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = 800;
    const height = 600;

    svg.attr("viewBox", `0 0 ${width} ${height}`);

    // Color interpolator for density (teal -> yellow -> orange -> red)
    const colorScale = d3.scaleLinear<string>()
      .domain([0, 40, 70, 100])
      .range(["#00E5A0", "#FFD700", "#FF4D00", "#D92D20"]);

    // Function to calculate radius based on density
    const radiusScale = d3.scaleLinear()
      .domain([0, 100])
      .range([15, 40]);

    // Draw Stadium Outline (Placeholder path)
    const stadiumContext = svg.select("g.stadium-outline");
    if (stadiumContext.empty()) {
      svg.append("g")
        .attr("class", "stadium-outline")
        .append("path")
        .attr("d", "M100,300 C100,100 700,100 700,300 C700,500 100,500 100,300 Z")
        .attr("stroke", "#1A1A2E")
        .attr("stroke-width", "8")
        .attr("fill", "none");

      // Pitch
      svg.select("g.stadium-outline")
        .append("rect")
        .attr("x", "300")
        .attr("y", "200")
        .attr("width", "200")
        .attr("height", "200")
        .attr("rx", "10")
        .attr("fill", "#1A1A2E")
        .attr("opacity", "0.3");
    }

    // Join data for zones
    const zoneGroup = svg.selectAll("g.zone")
      .data(zones, (d: any) => d.id);

    // Enter
    const zoneEnter = zoneGroup.enter()
      .append("g")
      .attr("class", "zone")
      .attr("transform", d => `translate(${(d.coordinates.x / 100) * width}, ${(d.coordinates.y / 100) * height})`);

    // Outer ripple circle
    zoneEnter.append("circle")
      .attr("class", "ripple")
      .attr("r", 0)
      .attr("fill", d => colorScale(d.crowdDensity))
      .attr("opacity", 0.4);

    // Inner core circle
    zoneEnter.append("circle")
      .attr("class", "core")
      .attr("r", d => radiusScale(d.crowdDensity))
      .attr("fill", d => colorScale(d.crowdDensity));

    // Update
    zoneGroup.transition()
      .duration(750)
      .ease(d3.easeCubicOut)
      .attr("transform", d => `translate(${(d.coordinates.x / 100) * width}, ${(d.coordinates.y / 100) * height})`);

    zoneGroup.select("circle.core")
      .transition()
      .duration(750)
      .attr("r", d => radiusScale(d.crowdDensity))
      .attr("fill", d => colorScale(d.crowdDensity));

    zoneGroup.select("circle.ripple")
      .transition()
      .duration(750)
      .attr("fill", d => colorScale(d.crowdDensity));

    // Exit
    zoneGroup.exit().remove();

    // Pulse animation for ripples
    const animateRipple = () => {
      svg.selectAll("circle.ripple")
        .attr("r", d => radiusScale((d as any).crowdDensity))
        .attr("opacity", 0.6)
        .transition()
        .duration(2000)
        .ease(d3.easeQuadOut)
        .attr("r", d => radiusScale((d as any).crowdDensity) * 2.5)
        .attr("opacity", 0)
        .on("end", animateRipple);
    };

    // start ripple once
    if (!svgRef.current.dataset.animated) {
      svgRef.current.dataset.animated = "true";
      animateRipple();
    }

  }, [zones]);

  return (
    <div className="w-full h-full relative group">
      <svg ref={svgRef} className="w-full h-full object-contain" />

      {/* Legend */}
      <div className="absolute bottom-4 left-4 glass-card p-3 flex space-x-4 items-center">
        <span className="text-xs text-text-muted uppercase tracking-widest font-semibold">Density:</span>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-accent-2 mr-1"></div>
          <span className="text-xs text-text-main text-opacity-80">Low</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-gold mr-1"></div>
          <span className="text-xs text-text-main text-opacity-80">Mid</span>
        </div>
        <div className="flex items-center">
          <div className="w-3 h-3 rounded-full bg-[#D92D20] mr-1 animate-pulse"></div>
          <span className="text-xs text-text-main text-opacity-80">High</span>
        </div>
      </div>
    </div>
  );
}
