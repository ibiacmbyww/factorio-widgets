import { useState, useMemo, JSX } from 'react'
import styles from './InsertersToSaturateBeltCalculator.module.scss'

// ─── Constants ────────────────────────────────────────────────────────────────

const TICKS_PER_SECOND = 60 as const

// ─── Types ────────────────────────────────────────────────────────────────────

type BeltType = 'Yellow' | 'Red' | 'Blue' | 'Green'
type InserterType = 'Burner' | 'Reg' | 'Fast_Stack' | 'Long'

type Belt = {
  publicString: string,
  itemsPerSecond: number
}

type Inserter = {
  publicString: string,
  ticksPerFullRotation: number
}

type CalculateInsertersToSaturateBeltResult = {
  insertersNeeded: number
  throughputPerInserter: number
  beltThroughput: number
}

const BELT_TYPE: Record<BeltType, Belt> = {
  Yellow: { publicString: "Yellow", itemsPerSecond: 15 },
  Red: { publicString: "Red", itemsPerSecond: 30 },
  Blue: { publicString: "Blue", itemsPerSecond: 45 },
  Green: { publicString: "Green", itemsPerSecond: 60 }
}

const INSERTER_BASE: Record<InserterType, Inserter> = {
  Burner: { publicString: "Burner", ticksPerFullRotation: 76 },
  Reg: { publicString: "Reg", ticksPerFullRotation: 70 },
  Fast_Stack: { publicString: "Fast / Stack", ticksPerFullRotation: 25 },
  Long: { publicString: "Long", ticksPerFullRotation: 50 }
}

const BELT_TYPES = Object.entries(BELT_TYPE) as [string, Belt][]
const INSERTER_TYPES = Object.entries(INSERTER_BASE) as [InserterType, Inserter][]

const DEFAULT_INSERTER_KEY: InserterType = 'Fast_Stack'

const InsertersToSaturateBeltCalculator = (): JSX.Element => {
  const [selectedInserterKey, setSelectedInserterKey] = useState<InserterType | 'Custom'>(DEFAULT_INSERTER_KEY)
  const [dirty, setDirty] = useState<boolean>(false)
  const [customTicks, setCustomTicks] = useState<number>(INSERTER_BASE[DEFAULT_INSERTER_KEY].ticksPerFullRotation)
  const [inserterCapacity, setInserterCapacity] = useState<number>(1)
  const [beltType, setBeltType] = useState<BeltType>('Yellow')
  const [beltStacks, setBeltStacks] = useState<number>(1)

  const inserter: Inserter = dirty || selectedInserterKey === 'Custom'
    ? { publicString: "Custom", ticksPerFullRotation: customTicks }
    : INSERTER_BASE[selectedInserterKey]
  
  const handleBeltTypeChange = (e: React.ChangeEvent<HTMLSelectElement>): void => {
    setBeltType(e.target.value as BeltType)
  }

  const result = useMemo<CalculateInsertersToSaturateBeltResult>(() => {
    // the console version
    // console.log(
    //   ( () => {
    //     const customTicks = 25
    //     const inserterCapacity = 2
    //     const TICKS_PER_SECOND = 60
    //     const beltStacks = 1;
    //     const beltCapacity = 30
    //     const prolongedSwingLength   = (customTicks + (2 * (inserterCapacity - 1)))
    //     const inserterItemsPerSecond = (inserterCapacity * TICKS_PER_SECOND) / prolongedSwingLength;
    //     const beltThroughput  				= beltStacks * beltCapacity;
    //     const insertersNeeded        = beltThroughput / inserterItemsPerSecond;
    //     return {
    //       throughputPerInserter: Math.round(inserterItemsPerSecond * 1000) / 1000,
    //       beltThroughput,
    //       insertersNeeded,
    //     };
    //   } )()
    // )
    const prolongedSwingLength = inserter.ticksPerFullRotation + (2 * (inserterCapacity - 1))
    const inserterItemsPerSecond = (inserterCapacity * TICKS_PER_SECOND) / prolongedSwingLength
    const beltThroughput = beltStacks * BELT_TYPE[beltType].itemsPerSecond
    const insertersNeeded = beltThroughput / inserterItemsPerSecond

    return {
      throughputPerInserter: Math.round(inserterItemsPerSecond * 1000) / 1000,
      beltThroughput,
      insertersNeeded
    }
  }, [inserter, inserterCapacity, beltType, beltStacks])

  return (
    <div className={styles['inserters-to-saturate-belt-calculator']}>
      <h2>Inserter Saturation Calculator</h2>

      {/* ── Belt settings ── */}
      <fieldset>
        <legend>Belt Settings</legend>

        <label htmlFor="belt-type">
          <span>Belt type:</span>
          <select id="belt-type" value={beltType} onChange={handleBeltTypeChange}>
            {BELT_TYPES.map(([k, v]) => (
              <option key={k} value={k}>
                {v.publicString} ({v.itemsPerSecond})
              </option>
            ))}
          </select>
        </label>

        {/* Stacks */}
        <label htmlFor="stacks">
          <span>Stacks:</span>
          <input
            id="stacks"
            type="number"
            min={1}
            max={6}
            step={1}
            value={beltStacks}
            onChange={(e) => {
              setBeltStacks(Number(e.target.value))
            }}
          />
        </label>
      </fieldset>

      {/* ── Inserter Settings ── */}
      <fieldset>
        <legend>Inserter Settings</legend>

        <label htmlFor="inserter-type">
          <span>Inserter Type:</span>
          <select
            id="inserter-type"
            value={dirty ? 'Custom' : selectedInserterKey}
            onChange={(e) => {
              const value = e.target.value
              if (value === 'Custom') {
                setDirty(true)
                setSelectedInserterKey('Custom')
              } else {
                setDirty(false)
                setSelectedInserterKey(value as InserterType)
              }
            }}
          >
            {INSERTER_TYPES.map(([k, v]) => (
              <option key={k} value={k}>
                {v.publicString} ({v.ticksPerFullRotation} ticks)
              </option>
            ))}
            {dirty && <option value="Custom" selected={dirty}>Custom</option>}
          </select>
        </label>

        <label htmlFor="custom-ticks">
          <span>Custom Ticks:</span>
          <input
            id="custom-ticks"
            type="number"
            value={inserter.ticksPerFullRotation}
            min={1}
            max={200}
            onChange={(e) => {
              setDirty(true)
              setSelectedInserterKey('Custom')
              setCustomTicks(Number(e.target.value))
            }}
          />
        </label>
        {/* <label htmlFor="inserter-type">Preset Revolution Times: </label>
        <select
          id="inserter-type"
          value={customTicks}
          onChange={(e) => {
            setCustomTicks(Number(e.target.value))}
          }
        >
          {INSERTER_TYPES.map(([k, v]) => (
            <option key={k} value={v.ticksPerFullRotation}>{k}</option>
          ))}
        </select> */}

        {/* Inserter Capacity */}
        <label htmlFor="inserter-capacity">
          <span>Inserter Capacity:</span>
          <input
            id="inserter-capacity"
            type="number"
            min={1}
            max={20}
            step={1}
            value={inserterCapacity}
            onChange={(e) => {
              setInserterCapacity(Number(e.target.value))
            }}
          />
        </label>
      </fieldset>

      {/* ── Result ── */}
      <fieldset className={styles["result"]}>
        <legend>Result</legend>
        <dl>
          <dt>Target belt throughput</dt>
          <dd>{result.beltThroughput} items/s</dd>

          <dt>Inserters needed</dt>
          <dd>{result.insertersNeeded}</dd>

          <dt>Throughput per inserter</dt>
          <dd>{result.throughputPerInserter} items/s</dd>
        </dl>
      </fieldset>
    </div>
  )
}

export default InsertersToSaturateBeltCalculator
