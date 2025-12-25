player.onChat("lava", function (num1, num2, num3) {
    blocks.place(MAGMA_BLOCK, posCamera(num1, num2, num3))
})
player.onChat("water", function (num1, num2, num3) {
    blocks.place(WATER, posCamera(num1, num2, num3))
})
player.onChat("air", function (num1, num2, num3) {
    blocks.place(AIR, posCamera(num1, num2, num3))
})
player.onChat("earth", function (num1, num2, num3) {
    blocks.place(GRANITE, posCamera(num1, num2, num3))
})
player.onChat("totem", function (num1, num2, num3) {
    builder.teleportTo(posCamera(num1, num2, num3))
    builder.move(UP, 3)
    builder.tracePath(GRASS)
})
player.onChat("metal", function (num1, num2, num3) {
    blocks.place(IRON_BLOCK, posCamera(num1, num2, num3))
})
player.onChat("ice", function (num1, num2, num3) {
    blocks.place(ICE, posCamera(num1, num2, num3))
})
player.onChat("fire ", function (num1, num2, num3) {
    blocks.place(FIRE, posCamera(num1, num2, num3))
})
player.onChat("lightning", function (num1, num2, num3) {
    mobs.spawn(LIGHTNING_BOLT, posCamera(num1, num2, num3))
})
