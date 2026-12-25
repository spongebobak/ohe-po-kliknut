let mySprite = sprites.create(assets.image`fire red`, SpriteKind.Player)
forever(function () {
    if (controller.A.isPressed()) {
        mySprite.startEffect(effects.bubbles, 5000)
    }
    if (controller.B.isPressed()) {
        mySprite.startEffect(effects.fire, 5000)
    }
})
