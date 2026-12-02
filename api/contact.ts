import { handleContactSubmission } from '../src/lib/formHandlers';
import { createVercelPostHandler } from '../src/lib/vercelAdapter';

export default createVercelPostHandler(handleContactSubmission);
