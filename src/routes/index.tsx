import { createFileRoute } from "@tanstack/react-router";
import { geladinhosHead, GeladinhosPage } from "../components/geladinhos-page";

export const Route = createFileRoute("/")({ head: geladinhosHead, component: GeladinhosPage });
