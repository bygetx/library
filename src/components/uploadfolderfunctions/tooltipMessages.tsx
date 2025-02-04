import { useTranslation } from "react-i18next";

interface TooltipMessages {
  Padding: string;
  ReverseSortImageFiles: string;
  RightToLeft: string;
  MirrorImage: string;
  Orientation: string;
  Transposition: string;
}
const { t } = useTranslation();
const tooltipMessages: TooltipMessages = {
  Padding: t("Tooltip.Padding"),
  ReverseSortImageFiles: t("Tooltip.ReverseSortImageFiles"),
  RightToLeft: t("Tooltip.RightToLeft"),
  MirrorImage: t("Tooltip.MirrorImage"),
  Orientation: t("Tooltip.Orientation"),
  Transposition: t("Tooltip.Transposition"),
};

export default tooltipMessages;

