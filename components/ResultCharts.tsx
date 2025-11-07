
import React, { useEffect, useRef, useCallback } from 'react';
import { Results, Unit } from '../types';

declare var Chart: any; // Using Chart.js from CDN

interface ResultChartsProps {
    results: Results;
    unit: Unit;
}

const ResultCharts: React.FC<ResultChartsProps> = ({ results, unit }) => {
    const areaChartRef = useRef<HTMLCanvasElement>(null);
    const materialsChartRef = useRef<HTMLCanvasElement>(null);
    const areaChartInstance = useRef<any>(null);
    const materialsChartInstance = useRef<any>(null);

    const destroyCharts = () => {
        if (areaChartInstance.current) {
            areaChartInstance.current.destroy();
            areaChartInstance.current = null;
        }
        if (materialsChartInstance.current) {
            materialsChartInstance.current.destroy();
            materialsChartInstance.current = null;
        }
    };

    const renderCharts = useCallback(() => {
        destroyCharts(); // Clear previous instances before rendering

        const isMobile = window.innerWidth < 768;

        const commonOptions = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#5d4e37',
                        font: {
                            family: 'sans-serif',
                            size: 12,
                        },
                    },
                },
            },
        };

        if (areaChartRef.current) {
            const areaCtx = areaChartRef.current.getContext('2d');
            areaChartInstance.current = new Chart(areaCtx, {
                type: 'pie',
                data: {
                    labels: ['Net Wall Area', 'Openings Area'],
                    datasets: [{
                        data: [results.netArea, results.openingsArea],
                        backgroundColor: ['#8b7355', '#d4b5a0'],
                        borderColor: '#f5e6d3',
                        borderWidth: 2,
                    }]
                },
                options: {
                    ...commonOptions,
                    plugins: {
                        ...commonOptions.plugins,
                        legend: {
                            ...commonOptions.plugins.legend,
                            position: isMobile ? 'top' : 'right',
                        },
                    },
                },
            });
        }

        if (materialsChartRef.current) {
            const materialsCtx = materialsChartRef.current.getContext('2d');
            materialsChartInstance.current = new Chart(materialsCtx, {
                type: 'bar',
                data: {
                    labels: ['Blocks (no waste)', 'Wastage Blocks', 'Cement Bags', `Sand (${unit === 'metric' ? 'm³' : 'ft³'})`],
                    datasets: [{
                        label: 'Material Quantities',
                        data: [
                            results.blocksNoWastage,
                            results.wastageBlocks,
                            results.cementBags,
                            parseFloat(results.sandVolume.toFixed(2)),
                        ],
                        backgroundColor: ['#8b7355', '#bc8f6b', '#a0856c', '#d4b5a0'],
                        borderColor: '#f5e6d3',
                        borderWidth: 2,
                        borderRadius: 5,
                    }]
                },
                options: {
                    ...commonOptions,
                    indexAxis: isMobile ? 'y' : 'x', // Switch to horizontal on mobile
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: { color: '#5d4e37', font: { size: 10 } },
                            grid: { color: 'rgba(139, 115, 85, 0.1)' }
                        },
                        x: {
                            ticks: { color: '#5d4e37', font: { size: 10 } },
                            grid: { display: !isMobile }
                        }
                    }
                }
            });
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [results, unit]);

    useEffect(() => {
        renderCharts();

        const handleResize = () => {
            renderCharts();
        };

        window.addEventListener('resize', handleResize);

        // Cleanup function
        return () => {
            window.removeEventListener('resize', handleResize);
            destroyCharts();
        };
    }, [renderCharts]);

    return (
        <div className="my-10">
            <h3 className="text-2xl font-semibold text-[#5d4e37] mb-5 flex items-center gap-3">
                <span className="text-2xl">📊</span> Visual Breakdown
            </h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white/25 backdrop-blur-md rounded-2xl p-5 border border-white/40 h-80 md:h-96">
                    <h4 className="text-center font-semibold text-[#5d4e37] mb-4">Area Distribution ({unit === 'metric' ? 'm²' : 'ft²'})</h4>
                    <canvas ref={areaChartRef}></canvas>
                </div>
                <div className="bg-white/25 backdrop-blur-md rounded-2xl p-5 border border-white/40 h-80 md:h-96">
                    <h4 className="text-center font-semibold text-[#5d4e37] mb-4">Material Quantities</h4>
                    <canvas ref={materialsChartRef}></canvas>
                </div>
            </div>
        </div>
    );
};

export default ResultCharts;