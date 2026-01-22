"use client";

import { driver } from "driver.js";
import "driver.js/dist/driver.css";

export function startTour() {
    const driverObj = driver({
        showProgress: true,
        steps: [
            {
                element: "#home",
                popover: {
                    title: "Home",
                    description: "This is the introduction section of the website.",
                },
            },
            {
                element: "#about",
                popover: {
                    title: "About",
                    description: "Here you can learn more about me.",
                },
            },
            {
                element: "#projects",
                popover: {
                    title: "Projects",
                    description: "These are the projects I have worked on.",
                },
            },
            {
                element: "#skills",
                popover: {
                    title: "Skills",
                    description: "This section shows my technical skills.",
                },
            },
            {
                element: "#experience",
                popover: {
                    title: "Experience",
                    description: "My professional experience is listed here.",
                },
            },
            {
                element: "#contact",
                popover: {
                    title: "Contact",
                    description: "You can contact me from this section.",
                },
            },
        ],
    });

    driverObj.drive();
}
