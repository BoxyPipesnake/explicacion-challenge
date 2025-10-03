const wrapLabel = (label, maxLength = 16) => {
    if (typeof label !== 'string' || label.length <= maxLength) {
        return label;
    }
    const words = label.split(' ');
    const lines = [];
    let currentLine = '';
    words.forEach(word => {
        if ((currentLine + ' ' + word).trim().length > maxLength) {
            lines.push(currentLine.trim());
            currentLine = word;
        } else {
            currentLine = (currentLine + ' ' + word).trim();
        }
    });
    if (currentLine) {
        lines.push(currentLine.trim());
    }
    return lines;
};

const tooltipTitleCallback = (tooltipItems) => {
    const item = tooltipItems[0];
    if (!item) return '';
    let label = item.chart.data.labels[item.dataIndex];
    return Array.isArray(label) ? label.join(' ') : label;
};

const chartDefaultOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            labels: {
                color: '#3d405b',
                font: {
                    family: "'Inter', sans-serif",
                    size: 14
                }
            }
        },
        tooltip: {
            enabled: true,
            callbacks: {
                title: tooltipTitleCallback
            },
            bodyFont: {
                family: "'Inter', sans-serif"
            },
            titleFont: {
                family: "'Inter', sans-serif"
            }
        }
    },
    scales: {
        x: {
            ticks: {
                 color: '#3d405b',
                 font: { family: "'Inter', sans-serif" }
            },
            grid: { display: false }
        },
        y: {
             ticks: {
                 color: '#3d405b',
                 font: { family: "'Inter', sans-serif" }
            },
            grid: { color: '#e0e0e0' }
        }
    }
};

document.addEventListener('DOMContentLoaded', function() {
    const audienceCtx = document.getElementById('audienceChart').getContext('2d');
    new Chart(audienceCtx, {
        type: 'doughnut',
        data: {
            labels: ['Planificadores de Eventos', 'Turismo y Vacaciones', 'Agricultores', 'Competiciones Deportivas'].map(l => wrapLabel(l)),
            datasets: [{
                label: 'Público Objetivo',
                data: [40, 25, 20, 15],
                backgroundColor: ['#e07a5f', '#81b29a', '#f2cc8f', '#3d405b'],
                borderColor: '#f4f1de',
                borderWidth: 4,
                hoverOffset: 4
            }]
        },
        options: {
            ...chartDefaultOptions,
            plugins: {
                ...chartDefaultOptions.plugins,
                legend: {
                    position: 'bottom',
                    labels: chartDefaultOptions.plugins.legend.labels
                }
            }
        }
    });

    const weatherProbCtx = document.getElementById('weatherProbChart').getContext('2d');
    new Chart(weatherProbCtx, {
        type: 'bar',
        data: {
            labels: ['Días muy calurosos (>30°C)', 'Alta probabilidad de lluvia', 'Sensación de Incomodidad', 'Condiciones de mucho viento'].map(l => wrapLabel(l)),
            datasets: [{
                label: 'Probabilidad Histórica (%)',
                data: [85, 75, 60, 40],
                backgroundColor: ['#e07a5f', '#81b29a', '#f2cc8f', '#3d405b'],
                borderRadius: 5,
                barPercentage: 0.6
            }]
        },
        options: {
            ...chartDefaultOptions,
            plugins: {
                ...chartDefaultOptions.plugins,
                legend: { display: false }
            },
            scales: {
                ...chartDefaultOptions.scales,
                y: {
                    ...chartDefaultOptions.scales.y,
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        ...chartDefaultOptions.scales.y.ticks,
                        callback: (value) => value + '%'
                    }
                }
            }
        }
    });
});
