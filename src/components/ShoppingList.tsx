import { useState } from 'react'
import { plantList } from '../datas/plantList'
import PlantItem from './ui/PlantItem'
import Categories from './Categories'
import '../styles/ShoppingList.css'
import type { Plant } from '../types'

interface ShoppingListProps {
	addToCart: (plant: Plant) => void
}

function ShoppingList({ addToCart }: ShoppingListProps) {
	const [activeCategory, setActiveCategory] = useState('')
	const categories = plantList.reduce<string[]>(
		(acc, plant) =>
			acc.includes(plant.category) ? acc : acc.concat(plant.category),
		[]
	)

	return (
		<div className='lmj-shopping-list'>
			<Categories
				categories={categories}
				setActiveCategory={setActiveCategory}
				activeCategory={activeCategory}
			/>

			<ul className='lmj-plant-list'>
				{plantList.map((plant) =>
					!activeCategory || activeCategory === plant.category ? (
						<li key={plant.id}>
							<PlantItem
								plant={plant}
								onAddToCart={() => addToCart(plant)}
							/>
						</li>
					) : null
				)}
			</ul>
		</div>
	)
}

export default ShoppingList
