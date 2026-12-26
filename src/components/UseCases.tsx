import { headings, useCases } from '../content';
import { MaskedHeading } from '../motion/MaskedHeading';
import { Tilt } from '../motion/Tilt';
import { UseCaseIcon } from './UseCaseIcons';
import '../styles/sections.css';

export function UseCases() {
  return (
    <section id="use-cases" className="section">
      <div className="wrap">
        <MaskedHeading lines={headings.cases} />
        <div className="cases">
          {useCases.map((c) => (
            <Tilt key={c.id} className="case">
              <UseCaseIcon id={c.id} />
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  );
}
