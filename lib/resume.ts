import { existsSync } from "node:fs";
import { join } from "node:path";

const LOCAL = "/resume/Himanshu_Shimpi_Resume.pdf";
const DRIVE = "https://drive.google.com/file/d/1HCH8yyUdHkWJ5D0E0bIP2xAvGRHCuUbp";

export const hasLocalResume = existsSync(join(process.cwd(), "public", LOCAL));

// Until the PDF is added to public/resume/, fall back to the Drive copy so no link breaks.
export const resumeFile = hasLocalResume ? LOCAL : `${DRIVE}/view`;
export const resumeEmbed = hasLocalResume ? LOCAL : `${DRIVE}/preview`;
