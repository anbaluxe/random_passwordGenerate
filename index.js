function generatePassword(length, number, lowerCase, upperCase, symbol) {
	const passwordArray = []
	let i = 0

	for (i; i < length; i++) {
		const rangeArray = []
		if (number) {
			rangeArray.push(Math.floor(Math.random() * 10))
		}
		if (lowerCase) {
			rangeArray.push(Math.floor(Math.random() * (122 - 97 + 1)) + 97)
		}
		if (upperCase) {
			rangeArray.push(Math.floor(Math.random() * (90 - 65 + 1)) + 65)
		}
		if (symbol) {
			rangeSymbol(rangeArray)
		}
		passwordArray.push(
			rangeArray[Math.floor(Math.random() * rangeArray.length)]
		)
	}

	return passwordArray
		.map(el => {
			if (el > 9) {
				return String.fromCodePoint(el.toString())
			}
			return el ** 1
		})
		.join('')
}

function rangeSymbol(arr) {
	const rangeSymbolArray = []

	//--------Создаем массив с символами----------
	rangeSymbolArray.push(Math.floor(Math.random() * (46 - 33 + 1)) + 33)
	rangeSymbolArray.push(Math.floor(Math.random() * (64 - 58 + 1)) + 58)
	rangeSymbolArray.push(Math.floor(Math.random() * (96 - 91 + 1)) + 91)
	rangeSymbolArray.push(Math.floor(Math.random() * (126 - 123 + 1)) + 123)
	//--------------------------------------------

	arr.push(rangeSymbolArray[Math.floor(Math.random() * 4)])

	rangeSymbolArray.length = 0
}

const password = generatePassword(12, true, true, true, true)
console.log(password)
