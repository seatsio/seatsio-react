import { SeatsioSeatingChart, Region } from '@seatsio/seatsio-react';
import React, {useRef, useState} from 'react';
import './App.css';
import {SeatingChart, SelectableObject} from "@seatsio/seatsio-types";

type ColorScheme = 'light' | 'dark'

export const App = () => {
  const [unusedState, setUnusedState] = useState(0)
  const [colorScheme, setColorScheme] = useState<ColorScheme>('light')
  const [shown, setShown] = useState(true)
  const chartRef = useRef<SeatingChart | null>(null);
  const [selection, setSelection] = useState<SelectableObject[]>([]);
  const region: Region = 'eu'

  return (
    <div className={['container', colorScheme].join(' ')}>
        <header>
            <h1>Seats.io React playground</h1>
            <label>
                Color scheme
                <select name="colorScheme" onChange={e => setColorScheme(e.target.value as ColorScheme)} value={colorScheme}>
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                </select>
            </label>
            <label>
                Unused state
                <select name="unusedState" onChange={e => setUnusedState(parseInt(e.target.value))} value={unusedState}>
                    <option>0</option>
                    <option>1</option>
                </select>
            </label>
            <label>
                Chart
                <select name="shown" onChange={e => { setShown(e.target.value === 'true'); setSelection([]) }} value={shown + ''}>
                    <option value="true">Visible</option>
                    <option value="false">Hidden</option>
                </select>
            </label>
        </header>
        <div id="chart">
            {shown &&
            <SeatsioSeatingChart
                workspaceKey="publicDemoKey"
                event="smallTheatreEvent1"
                colorScheme={colorScheme}
                region={region}
                chartJsUrl="https://cdn-staging-{region}.seatsio.net/chart.js"
                onRenderStarted={() => setSelection([])}
                onChartRendered={(chart) => (chartRef.current = chart)}
                onObjectSelected={async () => setSelection(await chartRef.current!.listSelectedObjects())}
                onObjectDeselected={async () => setSelection(await chartRef.current!.listSelectedObjects())}
            />
            }
        </div>
        <footer>
            <span>Selected</span>
            {selection.length === 0
                ? <span className="empty">Nothing yet. Click a seat on the chart.</span>
                : <ul>{selection.map((o) => <li key={o.label}>{o.labels.displayedLabel}</li>)}</ul>
            }
        </footer>
    </div>
  )
}

export default App
