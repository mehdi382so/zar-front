import type { Service } from "~/types/service";
import {
  Building2Icon,
  ChartColumn,
  GraduationCap,
  MessageCircleMore,
} from "lucide-vue-next";

export const useServices = (): Service[] => [
  {
    id: 0,
    title: "services.0.title",
    description: "services.0.description",
    buttonText: "services.0.buttonText",
    icon: MessageCircleMore,
    iconColor: "text-blue-600",
    buttonColor: "bg-blue-600",
    buttonHover: "hover:bg-blue-700"
  },
  {
    id: 1,
    title: "services.1.title",
    description: "services.1.description",
    buttonText: "services.1.buttonText",
    icon: Building2Icon,
    iconColor: "text-green-600",
    buttonColor: "bg-green-600",
    buttonHover: "hover:bg-green-700"
  },
  {
    id: 2,
    title: "services.2.title",
    description: "services.2.description",
    buttonText: "services.2.buttonText",
    icon: ChartColumn,
    iconColor: "text-purple-600",
    buttonColor: "bg-purple-600",
    buttonHover: "hover:bg-purple-700"
  },
  {
    id: 3,
    title: "services.3.title",
    description: "services.3.description",
    buttonText: "services.3.buttonText",
    icon: GraduationCap,
    iconColor: "text-orange-600",
    buttonColor: "bg-orange-600",
    buttonHover: "hover:bg-orange-700"
  },
];
