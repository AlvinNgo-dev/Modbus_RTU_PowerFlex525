// Keep these lines for a best effort IntelliSense of Visual Studio 2017 and higher.
/// <reference path="./../../Packages/Beckhoff.TwinCAT.HMI.Framework.14.3.360/runtimes/native1.12-tchmi/TcHmi.d.ts" />

function ReadFromServer(symbolString) {
    return new Promise((resolve, reject) => {
        var symbol = new TcHmi.Symbol(symbolString);
        symbol.readEx(function (data) {
            if (data.error === TcHmi.Errors.NONE) {
                resolve(data.value);
            } else {
                reject(data.error);
            }
        });
    });
}

function WriteToServer(symbolParameter, dataParameter) {
    return new Promise((resolve, reject) => {
        TcHmi.Symbol.writeEx(symbolParameter, dataParameter, function (data) {
            if (data.error === TcHmi.Errors.NONE) {
                resolve(data.error);
            } else {
                reject(data.error);
            }
        });
    });
}

// ==============================
// Chart Variables (based on your reference)
// ==============================
var chart = null;
var xValuesG = [];
var yValuesG = {
    freq: [],
    curr: [],
    volt: []
};

const MAX_POINTS = 60;

// ==============================
// Initialize after HMI is ready
// ==============================
TcHmi.EventProvider.register('onInitialized', function () {

    const canvas = document.getElementById('chart');

    if (!canvas) {
        console.error('Canvas not found');
        return;
    }

    const ctx = canvas.getContext('2d');

    chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: xValuesG,
            datasets: [
                {
                    label: 'Frequency (Hz)',
                    data: yValuesG.freq,
                    borderColor: '#00d4ff',   // cyan
                    backgroundColor: 'rgba(0,212,255,0.1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0
                },
                {
                    label: 'Current (A)',
                    data: yValuesG.curr,
                    borderColor: '#00ff88',   // green
                    backgroundColor: 'rgba(0,255,136,0.1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0
                },
                {
                    label: 'Voltage (V)',
                    data: yValuesG.volt,
                    borderColor: '#ffaa00',   // orange
                    backgroundColor: 'rgba(255,170,0,0.1)',
                    borderWidth: 2,
                    pointRadius: 0,
                    tension: 0
                }
            ]
        },
        options: {
            animation: false,
            responsive: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#ffffff'
                    }
                }
            },
            scales: {
                x: {
                    ticks: { color: '#aaaaaa' },
                    grid: { color: '#333333' }
                },
                y: {
                    min: 0,
                    max: 1000,   // <-- set your range here
                    ticks: { color: '#aaaaaa' },
                    grid: { color: '#333333' }
                }
            }
        }
    });

    (function () {
        var slider = document.getElementById('freqSlider');
        var output = document.getElementById('sliderValue');

        output.innerHTML = slider.value;

        slider.oninput = function () {
            output.innerHTML = this.value;

            // Write to PLC
            TcHmi.Server.writeSymbol(
                '%s%ADS.PLC1.MAIN.Frequency_Command%/s%',
                this.value
            );
        };

        // Read initial value from PLC
        TcHmi.Server.readSymbol('%s%PLC1.MAIN.CommandFrequency%/s%', function (data) {
            if (data.error === TcHmi.Errors.NONE) {
                slider.value = data.value;
                output.innerHTML = data.value;
            }
        });
    })();

    (function (/** @type {globalThis.TcHmi} */ TcHmi) {
        // If you want to unregister an event outside the event code you need to use the return value of the method register()
        let destroyOnInitialized = TcHmi.EventProvider.register('onInitialized', (e, data) => {
            // This event will be raised only once, so we can free resources. 
            // It's best practice to use destroy function of the event object within the callback function to avoid conflicts.
            e.destroy();
            // ----------------------
            // Place your code here!
            // ----------------------
        });
    })(TcHmi);

