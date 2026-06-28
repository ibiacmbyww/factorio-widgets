import { useState, useMemo } from 'react'
import styles from './CoalLiquefactionBalancer.module.scss'

const CoalLiquefactionBalancer: React.FC = () => {
  const [coalPerSecond, setCoalPerSecond] = useState<number>(48);
  const [numberOfMachinesCrackingHEAVYOil, setNumberOfMachinesCrackingHEAVYOil] = useState<number>(0);
  const [numberOfMachinesCrackingLIGHTOil, setNumberOfMachinesCrackingLIGHTOil] = useState<number>(0);

  const [numberOfPlasticBarMachines, setNumberOfPlasticBarMachines] = useState<number>(0);
  const [numberOfSolidFuelMachines, setNumberOfSolidFuelMachines] = useState<number>(0);
  const [numberOfLubricantMachines, setNumberOfLubricantMachines] = useState<number>(0);
  const [numberOfSulphurMachines, setNumberOfSulphurMachines] = useState<number>(0);
  const [numberOfLiquefactionMachines, setNumberOfLiquefactionMachines] = useState<number>(0);
  // const [liquefactionMachinesGoHigh, setLiquefactionMachinesGoHigh] = useState<"UP" | "DOWN" | "OFF">("OFF")

  const {
    excessCoalPerSecond,
    excessHeavyOil,
    lubricantPerSecond,
    excessLightOil,
    solidFuelPerSecond,
    excessPG,
    plasticBarsPerSecond,
    sulphurPerSecond,
  } = useMemo(() => {
    let excessCoalPerSecond = coalPerSecond - (2 * numberOfLiquefactionMachines)
    let excessHeavyOil = numberOfLiquefactionMachines * 13
    let excessLightOil = numberOfLiquefactionMachines * 4
    let excessPG = numberOfLiquefactionMachines * 2

    const lubricantPerSecond = numberOfLubricantMachines * 10
    excessHeavyOil -= lubricantPerSecond
    excessHeavyOil -= numberOfMachinesCrackingHEAVYOil * 20
    excessLightOil += numberOfMachinesCrackingHEAVYOil * 15

    const solidFuelPerSecond = numberOfSolidFuelMachines
    excessLightOil -= numberOfSolidFuelMachines * 20
    excessLightOil -= numberOfMachinesCrackingLIGHTOil * 15
    excessPG += numberOfMachinesCrackingLIGHTOil * 10

    const plasticBarsPerSecond = numberOfPlasticBarMachines * 2
    excessPG -= numberOfPlasticBarMachines * 20
    excessCoalPerSecond -= numberOfPlasticBarMachines

    const sulphurPerSecond = numberOfSulphurMachines * 2
    excessPG -= numberOfSulphurMachines * 30

    return {
      excessCoalPerSecond,
      excessHeavyOil,
      lubricantPerSecond,
      excessLightOil,
      solidFuelPerSecond,
      excessPG,
      plasticBarsPerSecond,
      sulphurPerSecond,
    };
  }, [
    coalPerSecond,
    numberOfLiquefactionMachines,
    numberOfLubricantMachines,
    numberOfMachinesCrackingHEAVYOil,
    numberOfSolidFuelMachines,
    numberOfMachinesCrackingLIGHTOil,
    numberOfPlasticBarMachines,
    numberOfSulphurMachines,
  ]);

  return (
    <div className={styles["coal-liquefaction-balancer"]}>
      <h2>Coal Liquefaction Balancer</h2>
      <div className={styles["section"]}>
        <h2>Coal</h2>
        <label>
          <span>Available per second:</span>
          <input
            type="number"
            min={1}
            max={999999}
            value={coalPerSecond}
            onChange={(e) =>
              setCoalPerSecond(Number(e.target.value))
            }
          />
        </label>
        <div className={styles["section"]}>
          <h3>Processing</h3>
          <label>
            <span>Liquefaction plants:</span>
            <input
              type='number'
              min={0}
              value={numberOfLiquefactionMachines}
              onChange={(e) => {
                setNumberOfLiquefactionMachines((Number(e.target.value)))
              }}
            />
          </label>
          <label>
            <span>Plastic Bar plants:</span>
            <input
              type="number"
              min={0}
              value={numberOfPlasticBarMachines}
              onChange={(e) =>
                setNumberOfPlasticBarMachines(Number(e.target.value))
              }
            />
          </label>
          <label>
            <span>Sulphur plants:</span>
            <input
              type="number"
              min={0}
              value={numberOfSulphurMachines}
              onChange={(e) =>
                setNumberOfSulphurMachines(Number(e.target.value))
              }
            />
          </label>
        </div>
        <label>
          <span>Excess:</span>
          <input type='number' value={excessCoalPerSecond} readOnly />
        </label>
      </div>
      <div className={styles["section"]}>
        <h2>Heavy Oil</h2>
        <label>
          <span>Lubricant plants</span>
          <input
            type="number"
            min={0}
            value={numberOfLubricantMachines}
            onChange={(e) =>
              setNumberOfLubricantMachines(Number(e.target.value))
            }
          />
        </label>
        <label>
          <span>Cracking plants</span>
          <input
            type="number"
            min={1}
            value={numberOfMachinesCrackingHEAVYOil}
            onChange={(e) =>
              setNumberOfMachinesCrackingHEAVYOil(Number(e.target.value))
            }
          />
        </label>
        <label>
          <span>Excess:</span>
          <input type='number' value={excessHeavyOil} readOnly />
        </label>
      </div>
      <div className={styles["section"]}>
        <h2>Light Oil</h2>
        <label>
          <span>Solid Fuel plants</span>
          <input
            type="number"
            min={0}
            value={numberOfSolidFuelMachines}
            onChange={(e) =>
              setNumberOfSolidFuelMachines(Number(e.target.value))
            }
          />
        </label>
        <label>
          <span>Cracking</span>
          <input
            type="number"
            min={1}
            value={numberOfMachinesCrackingLIGHTOil}
            onChange={(e) =>
              setNumberOfMachinesCrackingLIGHTOil(Number(e.target.value))
            }
          />
        </label>
        <label>
          <span>Excess:</span>
          <input type='number' value={excessLightOil} readOnly />
        </label>
      </div>
      <div className={styles["section"]}>
        <h2>Petroleum Gas</h2>
        <label>
          <span>Sulphur plants</span>
          <input
            type="number"
            min={0}
            value={numberOfSulphurMachines}
            onChange={(e) =>
              setNumberOfSulphurMachines(Number(e.target.value))
            }
          />
        </label>
        <label>
          <span>Plastic Bar plants</span>
          <input
            type="number"
            min={0}
            value={numberOfPlasticBarMachines}
            onChange={(e) =>
              setNumberOfPlasticBarMachines(Number(e.target.value))
            }
          />
        </label>
        <label>
          <span>Excess:</span>
          <input type='number' value={excessPG} readOnly />
        </label>
      </div>
      <dl>
        <dt>Excess Coal/s</dt>
        <dd>{excessCoalPerSecond}</dd>

        <dt>Petroleum Gas/s</dt>
        <dd>{excessPG}</dd>

        <dt>Light Oil/s</dt>
        <dd>{excessLightOil}</dd>

        <dt>Heavy Oil/s</dt>
        <dd>{excessHeavyOil}</dd>

        <dt>Plastic Bars/s LMAO</dt>
        <dd>{plasticBarsPerSecond}</dd>

        <dt>Solid Fuel</dt>
        <dd>{solidFuelPerSecond}</dd>

        <dt>Lubricant</dt>
        <dd>{lubricantPerSecond}</dd>

        <dt>Sulphur</dt>
        <dd>{sulphurPerSecond}</dd>
      </dl>
    </div>
  );
};

export default CoalLiquefactionBalancer;
