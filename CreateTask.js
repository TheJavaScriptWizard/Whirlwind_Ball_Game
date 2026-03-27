const readline = require('readline')
const rl = readline.createInterface({
	input: process.stdin,
	output: process.stdout
})

let gridWidth = 80
let gridHeight = 40
let holePosition = 60
let grid = [];

function createBoard() {
	for (let y = 0; y < gridHeight; y++) {
		let row = []

		for (let x = 0; x < gridWidth; x++) {
			if (y == gridHeight - 1) {
				if (x == holePosition - 1) {
					row.push(" ")
				} else {
					row.push("=")
				}	
			} else {
				row.push(".")
			}
		}
		grid.push(row)
	}
}

function drawBoard(boardArray) {
	console.clear();
	
	for (let y = 0; y < gridHeight; y++) {
		let currentRow = boardArray[y]
		console.log(currentRow.join(""))
	}
}

function runSimulation(boardArray, startX, startY, velocityX, restitution) {
	let currentX = startX
	let currentY = startY
	let velocityY = 0
	let gravity = 1

	let visualX = Math.round(currentX)
	let visualY = Math.round(currentY)

	let dt = 0.2 

	const gameLoop = setInterval(() => {
		if (boardArray[visualY] && boardArray[visualY][visualX] === "0") {
			boardArray[visualY][visualX] = "."
		}

		velocityY += gravity * dt
		currentY += velocityY * dt
		currentX += velocityX * dt

		visualX = Math.round(currentX)
		visualY = Math.round(currentY)

		if (visualY >= gridHeight - 1) {
			if (visualX === holePosition - 1) {
				visualY = gridHeight - 1
				boardArray[visualY][visualX] = "0"
				drawBoard(boardArray)

				console.log("YOU WIN!")

				clearInterval(gameLoop)
				return
			} else {
				currentY = gridHeight - 2
				visualY = gridHeight - 2
				
				velocityY = -velocityY * restitution
				velocityX = velocityX * restitution
			}
		}

		if (visualX >= gridWidth || visualX < 0) {

			drawBoard(boardArray)
			console.log("It flew off the screen! YOU LOSE.")
			clearInterval(gameLoop)
			return
		}

		if (Math.abs(velocityX) < 0.1 && Math.abs(velocityY) <= 1 && visualY >= gridHeight - 2) {
			console.log("Out of momentum! YOU LOSE.")
			clearInterval(gameLoop)
			return
		}

		boardArray[visualY][visualX] = "0"
		drawBoard(boardArray)

	}, 100 * dt) 
}

createBoard()

rl.question('Enter starting horizontal velocity: ', (velocityAnswer) => {
	rl.question('Enter floor bounciness (e.g. 0.7 for 70% bounce): ', (bounceAnswer) => {
		let userVelocity = parseFloat(velocityAnswer)
		let userBounce = parseFloat(bounceAnswer)

		runSimulation(grid, 2, 2, userVelocity, userBounce)
		rl.close()
	})
})
