import { corridorRows, headings } from '../content';
import { MaskedHeading } from '../motion/MaskedHeading';
import '../styles/api.css';

export function Corridors() {
  return (
    <section id="corridors" className="section">
      <div className="wrap">
        <MaskedHeading lines={headings.corridors} />
        <p className="section-sub">{headings.corridorsSub}</p>

        <div className="corridor-wrap">
          <table className="corridor-table">
            <thead>
              <tr>
                <th>Sending Market</th>
                <th>Currency</th>
                <th>FX Relationship</th>
                <th>Local Collection Rails</th>
                <th>Key Structural Note</th>
              </tr>
            </thead>
            <tbody>
              {corridorRows.map((row) => (
                <tr key={row.code}>
                  <td>
                    <strong>{row.origin}</strong>
                    <span className="corridor-code mono">{row.code} → ZM</span>
                  </td>
                  <td className="mono">{row.currency}</td>
                  <td>
                    <span className={row.fx.includes('CMA') ? 'fx-cma' : ''}>{row.fx}</span>
                  </td>
                  <td>{row.rails}</td>
                  <td className="muted">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="provider-registry">
          <p className="mono registry-title">Supported source provider values (draft) · Payouts settle to Zambia (MTN_MOMO, AIRTEL_MONEY, ZAMTEL, BANK)</p>
          <ul>
            {corridorRows.map((row) => (
              <li key={row.code} className="mono">
                <span className="reg-code">{row.code}:</span> {row.providers}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
