// para criação dos icônes nos posts dinamicamentos

const paths = {
    userCircle: "M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    chatBubble: "M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z"
}

function createIcon(path){
    const ns = "http://www.w3.org/2000/svg"
    const svg = document.createElementNS(ns, "svg")
    svg.setAttribute("class", "icon")
    svg.setAttribute("fill", "none")
    svg.setAttribute("viewBox", "0 0 24 24")
    svg.setAttribute("stroke-width", "1.5")
    svg.setAttribute("stroke", "currentColor")
    svg.setAttribute("aria-hidden", "true")

    const pathElement = document.createElementNS(ns, "path")
    pathElement.setAttribute("stroke-linecap", "round")
    pathElement.setAttribute("stroke-linejoin", "round")
    pathElement.setAttribute("d", path)
    svg.appendChild(pathElement)
    return svg
}

export const iconUserCircle = () => createIcon(paths.userCircle)
export const iconChatBubble = () => createIcon(paths.chatBubble)
