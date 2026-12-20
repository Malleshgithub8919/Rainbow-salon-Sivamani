import { Link } from 'react-router-dom'
export default function NotFound(){return <section className="section not-found"><div className="container"><span className="eyebrow">Error 404</span><h1>This page has left the salon.</h1><p>The page you’re looking for could not be found.</p><Link className="button" to="/">Return home</Link></div></section>}
