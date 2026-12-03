function перевод () {
    if (list[0] == 1 && list[1] == 1 && (list[2] == 1 && (list[3] == 1 && list[4] == 1))) {
        strouk = "0"
    } else if (list[0] == 1 && list[1] == 1 && (list[2] == 1 && (list[3] == 1 && list[4] == 0))) {
        strouk = "9"
    } else if (list[0] == 1 && list[1] == 1 && (list[2] == 1 && (list[3] == 0 && list[4] == 0))) {
        strouk = "8"
    } else if (list[0] == 1 && list[1] == 1 && (list[2] == 0 && (list[3] == 0 && list[4] == 0))) {
        strouk = "7"
    } else if (list[0] == 1 && list[1] == 0 && (list[2] == 0 && (list[3] == 0 && list[4] == 0))) {
        strouk = "6"
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 0 && (list[3] == 0 && list[4] == 0))) {
        strouk = "5"
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 0 && (list[3] == 0 && list[4] == 1))) {
        strouk = "4"
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 0 && (list[3] == 1 && list[4] == 1))) {
        strouk = "3"
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 1 && (list[3] == 1 && list[4] == 1))) {
        strouk = "2"
    } else if (list[0] == 0 && list[1] == 1 && (list[2] == 1 && (list[3] == 1 && list[4] == 1))) {
        strouk = "1"
    } else if (list[0] == 1 && list[1] == 1 && (list[2] == 0 && list[3] == 0)) {
        strouk = "z"
    } else if (list[0] == 1 && list[1] == 0 && (list[2] == 1 && list[3] == 1)) {
        strouk = "y"
    } else if (list[0] == 1 && list[1] == 0 && (list[2] == 0 && list[3] == 1)) {
        strouk = "x"
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 0 && list[3] == 1)) {
        strouk = "v"
    } else if (list[0] == 0 && list[1] == 1 && (list[2] == 1 && list[3] == 1)) {
        strouk = "j"
    } else if (list[0] == 0 && list[1] == 1 && (list[2] == 0 && list[3] == 0)) {
        strouk = "l"
    } else if (list[0] == 0 && list[1] == 1 && (list[2] == 1 && list[3] == 0)) {
        strouk = "p"
    } else if (list[0] == 1 && list[1] == 1 && (list[2] == 0 && list[3] == 1)) {
        strouk = "q"
    } else if (list[0] == 1 && list[1] == 0 && (list[2] == 0 && list[3] == 0)) {
        strouk = "b"
    } else if (list[0] == 1 && list[1] == 0 && (list[2] == 1 && list[3] == 0)) {
        strouk = "c"
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 1 && list[3] == 0)) {
        strouk = "f"
    } else if (list[0] == 0 && list[1] == 0 && (list[2] == 0 && list[3] == 0)) {
        strouk = "h"
    } else if (list[0] == 0 && list[1] == 1 && list[2] == 1) {
        strouk = "w"
    } else if (list[0] == 0 && list[1] == 0 && list[2] == 1) {
        strouk = "u"
    } else if (list[0] == 0 && list[1] == 0 && list[2] == 0) {
        strouk = "s"
    } else if (list[0] == 0 && list[1] == 1 && list[2] == 0) {
        strouk = "r"
    } else if (list[0] == 1 && list[1] == 1 && list[2] == 1) {
        strouk = "o"
    } else if (list[0] == 1 && list[1] == 0 && list[2] == 1) {
        strouk = "k"
    } else if (list[0] == 1 && list[1] == 1 && list[2] == 0) {
        strouk = "g"
    } else if (list[0] == 1 && list[1] == 0 && list[2] == 0) {
        strouk = "d"
    } else if (list[0] == 1 && list[1] == 0) {
        strouk = "n"
    } else if (list[0] == 1 && list[1] == 1) {
        strouk = "m"
    } else if (list[0] == 0 && list[1] == 0) {
        strouk = "i"
    } else if (list[0] == 0 && list[1] == 1) {
        strouk = "a"
    } else if (list[0] == 1) {
        strouk = "t"
    } else if (list[0] == 0) {
        strouk = "e"
    } else {
    	
    }
}
input.onButtonPressed(Button.A, function () {
    if (home == 1) {
        list.push(0)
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
radio.onReceivedString(function (receivedString) {
    basic.showString(receivedString)
    basic.pause(200)
    basic.clearScreen()
})
input.onButtonPressed(Button.B, function () {
    if (home == 1) {
        list.push(1)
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
input.onPinPressed(TouchPin.P1, function () {
    if (home == 1) {
        list.pop()
        basic.clearScreen()
        basic.pause(100)
        if (list[list.length - 1] == 0) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . . # . .
                . . . . .
                . . . . .
                `)
        } else if (list[list.length - 1] == 1) {
            basic.showLeds(`
                . . . . .
                . . . . .
                . # # # .
                . . . . .
                . . . . .
                `)
        } else {
            basic.clearScreen()
        }
    }
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    if (home == 1) {
        перевод()
        list = []
        radio.sendString(strouk)
        strouk = ""
        basic.showLeds(`
            . . . . .
            # # # # #
            # . . . #
            # # # # #
            . . . . .
            `)
        basic.pause(100)
        basic.clearScreen()
    } else {
        home = 1
        radio.setGroup(group)
        basic.showLeds(`
            . . . # .
            . . . # .
            # # # # #
            # . # # #
            # # # # #
            `)
        basic.pause(200)
        basic.clearScreen()
    }
})
let strouk = ""
let group = 0
let home = 0
let list: number[] = []
list = []
home = 0
group = 1
