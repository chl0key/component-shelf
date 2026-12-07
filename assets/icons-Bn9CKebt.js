var e=`// Written for Chloe's component shelf (not copied from Diorama UI).
// Diorama UI draws its glyphs with the \`griddy-icons\` package, which this shelf
// does not install. These are lucide-react look-alikes under the griddy names the
// copied components import, so their source can stay as upstream wrote it.
// Glyphs are close, not identical: the "Small" chevrons are plain lucide chevrons,
// and \`filled\` fills the shape with currentColor.

import {
  ArrowRight as LArrowRight,
  ArrowUp as LArrowUp,
  ArrowUpRight as LArrowUpRight,
  Check as LCheck,
  ChevronDown as LChevronDown,
  ChevronLeft as LChevronLeft,
  ChevronRight as LChevronRight,
  ChevronUp as LChevronUp,
  CircleAlert,
  CircleCheck,
  CircleMinus,
  CirclePause,
  CirclePlay,
  CircleX,
  Expand as LExpand,
  ExternalLink,
  FileText as LFileText,
  FileType,
  Globe as LGlobe,
  GripVertical,
  Image as LImage,
  Info,
  List,
  Menu as LMenu,
  Minus as LMinus,
  Plus as LPlus,
  RefreshCcw as LRefreshCcw,
  RefreshCw as LRefreshCw,
  Search as LSearch,
  Square,
  Table2,
  TriangleAlert,
  Unlink,
  Upload as LUpload,
  X,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

export type IconProps = LucideProps & { filled?: boolean };

function make(Icon: LucideIcon, name: string) {
  const Glyph = ({ filled, ...props }: IconProps) => (
    <Icon {...(filled ? { fill: "currentColor" } : {})} {...props} />
  );
  Glyph.displayName = name;
  return Glyph;
}

export const AlertCircle = make(CircleAlert, "AlertCircle");
export const AlertTriangle = make(TriangleAlert, "AlertTriangle");
export const ArrowRight = make(LArrowRight, "ArrowRight");
export const ArrowUp = make(LArrowUp, "ArrowUp");
export const ArrowUpRight = make(LArrowUpRight, "ArrowUpRight");
export const ChartTable = make(Table2, "ChartTable");
export const Check = make(LCheck, "Check");
export const CheckCircle = make(CircleCheck, "CheckCircle");
export const ChevronDown = make(LChevronDown, "ChevronDown");
export const ChevronDownSmall = make(LChevronDown, "ChevronDownSmall");
export const ChevronLeft = make(LChevronLeft, "ChevronLeft");
export const ChevronLeftSmall = make(LChevronLeft, "ChevronLeftSmall");
export const ChevronRight = make(LChevronRight, "ChevronRight");
export const ChevronRightSmall = make(LChevronRight, "ChevronRightSmall");
export const ChevronUp = make(LChevronUp, "ChevronUp");
export const Close = make(X, "Close");
export const CloseCircle = make(CircleX, "CloseCircle");
export const DragIndicator = make(GripVertical, "DragIndicator");
export const Expand = make(LExpand, "Expand");
export const FileText = make(LFileText, "FileText");
export const Globe = make(LGlobe, "Globe");
export const Image = make(LImage, "Image");
export const InfoCircle = make(Info, "InfoCircle");
export const LinkBroken = make(Unlink, "LinkBroken");
export const LinkExternal = make(ExternalLink, "LinkExternal");
export const ListBulleted = make(List, "ListBulleted");
export const Menu = make(LMenu, "Menu");
export const Minus = make(LMinus, "Minus");
export const MinusCircle = make(CircleMinus, "MinusCircle");
export const PauseCircle = make(CirclePause, "PauseCircle");
export const PdfFile = make(FileType, "PdfFile");
export const PlayCircle = make(CirclePlay, "PlayCircle");
export const Plus = make(LPlus, "Plus");
export const RefreshCcw = make(LRefreshCcw, "RefreshCcw");
export const RefreshCw = make(LRefreshCw, "RefreshCw");
export const Search = make(LSearch, "Search");
export const SquareRounded = make(Square, "SquareRounded");
export const Upload = make(LUpload, "Upload");
`;export{e as default};