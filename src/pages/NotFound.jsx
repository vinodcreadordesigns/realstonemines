import {Page} from '../components/common/Blocks'
import {Link} from 'react-router-dom'
export default function NotFound(){return <Page title="Page not found" lead="Error 404" text="This page does not exist." cta={false}>
 <div className="text-center"><Link className="btn" to="/">Go to Home</Link></div>
</Page>}
