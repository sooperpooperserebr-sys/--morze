radio.onReceivedNumber(function (receivedNumber) {
    if (receivedNumber == 0) {
        list.push(0)
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Quarter)), music.PlaybackMode.UntilDone)
    } else if (receivedNumber == 1) {
        list.push(1)
        music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
    } else {
        перевод()
        list = []
        basic.pause(500)
    }
    basic.clearScreen()
})
function перевод () {
    if (list[0] == 1 && list[1] == 1 && (list[2] == 1 && (list[3] == 1 && list[4] == 1))) {
        basic.showNumber(0)
    } else if (list[0] == 1 && list[1] == 1 && (list[2] == 1 && (list[3] == 1 && list[4] == 0))) {
        basic.showNumber(9)
    } else if (list[0] == 1 && list[1] == 1 && (list[2] == 1 && (list[3] == 0 && list[4] == 0))) {
        basic.showNumber(8)
    } else if (list[0] == 1 && list[1] == 1 && (list[2] == 0 && (list[3] == 0 && list[4] == 0))) {
        basic.showNumber(7)
    } else if (list[0] == 1 && list[1] == 0 && (list[2] == 0 && (list[3] == 0 && list[4] == 0))) {
        basic.showNumber(6)
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 0 && (list[3] == 0 && list[4] == 0))) {
        basic.showNumber(5)
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 0 && (list[3] == 0 && list[4] == 1))) {
        basic.showNumber(4)
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 0 && (list[3] == 1 && list[4] == 1))) {
        basic.showNumber(3)
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 1 && (list[3] == 1 && list[4] == 1))) {
        basic.showNumber(2)
    } else if (list[0] == 0 && list[1] == 1 && (list[2] == 1 && (list[3] == 1 && list[4] == 1))) {
        basic.showNumber(1)
    } else if (list[0] == 1 && list[1] == 1 && (list[2] == 0 && list[3] == 0)) {
        basic.showString("z")
    } else if (list[0] == 1 && list[1] == 0 && (list[2] == 1 && list[3] == 1)) {
        basic.showString("y")
    } else if (list[0] == 1 && list[1] == 0 && (list[2] == 0 && list[3] == 1)) {
        basic.showString("x")
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 0 && list[3] == 1)) {
        basic.showString("v")
    } else if (list[0] == 0 && list[1] == 1 && (list[2] == 1 && list[3] == 1)) {
        basic.showString("j")
    } else if (list[0] == 0 && list[1] == 1 && (list[2] == 0 && list[3] == 0)) {
        basic.showString("l")
    } else if (list[0] == 0 && list[1] == 1 && (list[2] == 1 && list[3] == 0)) {
        basic.showString("p")
    } else if (list[0] == 1 && list[1] == 1 && (list[2] == 0 && list[3] == 1)) {
        basic.showString("q")
    } else if (list[0] == 1 && list[1] == 0 && (list[2] == 0 && list[3] == 0)) {
        basic.showString("b")
    } else if (list[0] == 1 && list[1] == 0 && (list[2] == 1 && list[3] == 0)) {
        basic.showString("c")
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 1 && list[3] == 0)) {
        basic.showString("f")
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 0 && list[3] == 0)) {
        basic.showString("h")
    } else if (list[0] == 0 && list[1] == 1 && list[2] == 1) {
        basic.showString("w")
    } else if (list[0] == 0 && list[1] == 0 && list[2] == 1) {
        basic.showString("u")
    } else if (list[0] == 0 && list[1] == 0 && list[2] == 0) {
        basic.showString("s")
    } else if (list[0] == 0 && list[1] == 1 && list[2] == 0) {
        basic.showString("r")
    } else if (list[0] == 1 && list[1] == 1 && list[2] == 1) {
        basic.showString("o")
    } else if (list[0] == 1 && list[1] == 0 && list[2] == 1) {
        basic.showString("k")
    } else if (list[0] == 1 && list[1] == 1 && list[2] == 0) {
        basic.showString("g")
    } else if (list[0] == 1 && list[1] == 0 && list[2] == 0) {
        basic.showString("d")
    } else if (list[0] == 1 && list[1] == 0) {
        basic.showString("n")
    } else if (list[0] == 1 && list[1] == 1) {
        basic.showString("m")
    } else if (list[0] == 0 && list[1] == 0) {
        basic.showString("i")
    } else if (list[0] == 0 && list[1] == 1) {
        basic.showString("a")
    } else if (list[0] == 1) {
        basic.showString("t")
    } else if (list[0] == 0) {
        basic.showString("e")
    } else {
    	
    }
}
input.onButtonPressed(Button.A, function () {
    if (home == 1) {
        radio.sendNumber(0)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . # . .
            . . . . .
            . . . . .
            `)
    } else if (group > 1) {
        group += -1
        basic.showNumber(group)
    } else {
        basic.showNumber(group)
    }
})
input.onPinPressed(TouchPin.P2, function () {
    home = 0
    group = 1
    basic.showNumber(group)
})
input.onButtonPressed(Button.B, function () {
    if (home == 1) {
        radio.sendNumber(1)
        basic.showLeds(`
            . . . . .
            . . . . .
            . # # # .
            . . . . .
            . . . . .
            `)
    } else {
        group += 1
        basic.showNumber(group)
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (home == 1) {
        radio.sendNumber(2)
        basic.showLeds(`
            . . . . .
            # # # # #
            # . . . #
            # # # # #
            . . . . .
            `)
        basic.pause(200)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    } else {
        home = 1
        basic.showLeds(`
            . . . # .
            . . . # .
            # # # # #
            # . # # #
            # # # # #
            `)
        basic.pause(200)
        basic.showLeds(`
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            . . . . .
            `)
    }
})
let group = 0
let home = 0
let list: number[] = []
list = []
home = 0
group = 1
