async function fetchData() {
    try {
        const response = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();

        return data.meals[0];
    } catch (error) {
        throw new Error(`Failed to fetch data: ${error.message}`);
    }
}

function createElement(type, content = "", attributes = {}) {
    const element = document.createElement(type);

    if (content) element.textContent = content;

    for (const [key, value] of Object.entries(attributes)) {
        element.setAttribute(key, value);
    }

    return element;
}

function MealElements(tree, root) {
    if (!Array.isArray(tree)) return null;

    tree.forEach(node => {
        const element = createElement(node.type, node.content, node.attributes);
        root.appendChild(element);
    })

}

function ingredientList(ingredients) {
    const measurements = document.getElementById("measurements");
    measurements.innerHTML = "";

    ingredients.forEach(({name , measure}) => {
        measurements.innerHTML += `
            <tr>
                <td>${name}</td>
                <td>${measure}</td>
            </tr>
        `
    })
}

function getIngredients(meal) {
    const response = [];

    for (let i = 0; i < 20; i++) {

        if (meal[`strIngredient${i}`] && meal[`strIngredient${i}`].trim() !== "") {
            const ingredient = {
                name: meal[`strIngredient${i}`],
                measure: meal[`strMeasure${i}`]
            }

            response.push(ingredient);
        }
    }

    return response;
}

(async () => {
    try {
        const meal = await fetchData();
        const contentDiv = document.getElementById("content");
        console.log(meal);

        const response = getIngredients(meal);
        console.log(response)

        const parant = document.getElementById("content");

        MealElements([
            { type: "h2", content: meal.strMeal, attributes: { class: "meal-title" } },
            { type: "img", attributes: { class: "meal-thumb", src: meal.strMealThumb } },
        ], parant)

        ingredientList(response)

        const instruction = document.getElementById("instruction")

        instruction.innerText = meal.strInstructions;
    } catch (error) {
        console.log(error);
    }
})();
