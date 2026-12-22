import ServiceStatus from '../components/ServiceStatus.jsx';

export default function HomePage() {
  return (
    <>
      <section className="intro">
        <h1>Fitness and nutrition, in one place.</h1>
        <p>GetFit brings together monthly fitness assessments, personalised nutrition, and local fitness services.</p>
      </section>
      <ServiceStatus />
    </>
  );
}
