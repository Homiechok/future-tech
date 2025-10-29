import pxToRems from "./utils/pxToRems.js"

const MatchMedia = {
    mobile: window.matchMedia(`(width <= ${pxToRems(767.98)}rem)`)
}

export default MatchMedia