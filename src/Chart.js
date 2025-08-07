import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const Chart = ({ title, data }) => {
    const svgRef = useRef();
    const width = 600;
    const height = 400;
    const margin = { top: 20, right: 30, bottom: 30, left: 40 };

    // Detect chart type based on data format
    const isMultiSeries = Array.isArray(data[0][1]);

    useEffect(() => {
        const svg = d3
            .select(svgRef.current)
            .attr('width', width)
            .attr('height', height)
            .style('background', '#f9f9f9')
            .style('overflow', 'visible');

        // Clear previous content
        svg.selectAll('*').remove();

        // Set up scales
        const xScale = d3
            .scaleLinear()
            .domain(d3.extent(data, (d) => d[0]))
            .range([margin.left, width - margin.right]);

        // Determine y-scale based on chart type
        let yScale;
        if (isMultiSeries) {
            const allValues = data
                .flatMap((d) => d[1])
                .filter((v) => v !== null);
            yScale = d3
                .scaleLinear()
                .domain([d3.min(allValues, (d) => d), d3.max(allValues, (d) => d)])
                .range([height - margin.bottom, margin.top]);
        } else {
            const validValues = data
                .map((d) => d[1])
                .filter((v) => v !== null);
            yScale = d3
                .scaleLinear()
                .domain([d3.min(validValues, (d) => d), d3.max(validValues, (d) => d)])
                .range([height - margin.bottom, margin.top]);
        }

        // Define line generator
        const line = d3
            .line()
            .x((d) => xScale(d[0]))
            .y((d) => yScale(d[1]))
            .defined((d) => d[1] !== null); // Skip null values

        // Draw axes
        svg
            .append('g')
            .attr('transform', `translate(0, ${height - margin.bottom})`)
            .call(d3.axisBottom(xScale).ticks(5))
            .style('font-size', '12px');

        svg
            .append('g')
            .attr('transform', `translate(${margin.left}, 0)`)
            .call(d3.axisLeft(yScale).ticks(5))
            .style('font-size', '12px');

        if (isMultiSeries) {
            // Colors for multi-series lines
            const colors = ['blue', 'green', 'red'];

            // Render three lines for multi-series
            data[0][1].forEach((_, seriesIndex) => {
                const seriesData = data
                    .map((d) => [d[0], d[1][seriesIndex]])
                    .filter((d) => d[1] !== null);

                svg
                    .append('path')
                    .datum(seriesData)
                    .attr('fill', 'none')
                    .attr('stroke', colors[seriesIndex])
                    .attr('stroke-width', 2)
                    .attr('d', line);
            });
        } else {
            // Render single-series line
            const validData = data.filter((d) => d[1] !== null);
            svg
                .append('path')
                .datum(validData)
                .attr('fill', 'none')
                .attr('stroke', 'black')
                .attr('stroke-width', 2)
                .attr('d', line);
        }
    }, [data]);

    return (
        <div className="chart-container">
            <h2 className="chart-title">{title}</h2>
            <svg ref={svgRef}></svg>
        </div>
    );
};

export default Chart;