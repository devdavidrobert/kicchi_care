import { handleVolunteerSubmission } from '../src/lib/formHandlers.js';
import { createVercelPostHandler } from '../src/lib/vercelAdapter.js';

export default createVercelPostHandler(handleVolunteerSubmission);
