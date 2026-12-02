import { handleNewsletterSubmission } from '../src/lib/formHandlers';
import { createVercelPostHandler } from '../src/lib/vercelAdapter';

export default createVercelPostHandler(handleNewsletterSubmission);
