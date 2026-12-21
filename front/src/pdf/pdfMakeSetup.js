import pdfMake from "pdfmake/build/pdfmake";
import * as pdfFontsModule from "pdfmake/build/vfs_fonts";

const vfs =
    [pdfFontsModule.default, pdfFontsModule].find(
        (v) => v && v["Roboto-Regular.ttf"]
    ) ||
    pdfFontsModule.default?.pdfMake?.vfs ||
    pdfFontsModule.pdfMake?.vfs;

if (vfs && !pdfMake.vfs) {
    if (typeof pdfMake.addVirtualFileSystem === "function") {
        pdfMake.addVirtualFileSystem(vfs);
    } else {
        pdfMake.vfs = vfs;
    }
}

export default pdfMake;
