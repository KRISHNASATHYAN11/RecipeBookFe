import React, { useEffect, useState } from "react";
import { addRecipe, deleteRecipe, getAllRecipe } from "../services/AllApi";
import toast from "react-hot-toast";

const Home = () => {
  const [RecipeData, setRecipeData] = useState({
    title: "",
    description: "",
    ingredients: "",
    preparation: "",
    author: "",
  });

  const [recipeDetails, setRecipeDetails] = useState([]);

  useEffect(() => {
    getAllData();
  }, []);

  const onAddRecipeClick = async () => {
    try {
      if (
        RecipeData.title == "" ||
        RecipeData.description == "" ||
        RecipeData.ingredients == "" ||
        RecipeData.preparation == "" ||
        RecipeData.author == ""
      ) {
        toast.warning("Please fill the form");
      } else {
        let apiResponse = await addRecipe(RecipeData);
        getAllData()
        if (apiResponse.status == 201) {
          toast.success("Successfuly added the Recipe ");
        } else {
          toast.error(apiResponse.response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while adding Recipe");
    }
  };

  const getAllData = async () => {
    try {
      let apiResponse = await getAllRecipe();
      console.log(apiResponse.data.allRecipe);
      if (apiResponse.status == 200) {
        setRecipeDetails(apiResponse.data.allRecipe);
        toast.success("Successfully get all recipe");
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while getting the recipe");
    }
  };

  const onDeleteClick = async (id) => {
    try {
      let apiResponse = await deleteRecipe(id);
      getAllData()

      if (apiResponse.status == 200) {
        toast.success("Successfully deleted the recipe");
      } else {
        toast.error(apiResponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong while getting the recipe");
    }
  };

  return (
    <>
      <div className="text-center">
        <h1 className="text-center text-4xl mt-3 text-green-500 font-bold p-4">
          Add Your Recipe Here
        </h1>
        <input
          onChange={(e) =>
            setRecipeData({ ...RecipeData, title: e.target.value })
          }
          placeholder="Title"
          className="border rounded-2xl p-2 w-1/2 mt-3"
          type="text"
        />{" "}
        <br />
        <input
          onChange={(e) =>
            setRecipeData({ ...RecipeData, description: e.target.value })
          }
          placeholder="Description"
          className="border rounded-2xl p-2 w-1/2 mt-3"
          type="text"
        />
        <br />
        <input
          onChange={(e) =>
            setRecipeData({ ...RecipeData, ingredients: e.target.value })
          }
          placeholder="ingredients"
          className="border rounded-2xl p-2 w-1/2 mt-3"
          type="text"
        />
        <br />
        <textarea
          onChange={(e) =>
            setRecipeData({ ...RecipeData, preparation: e.target.value })
          }
          placeholder="preparation"
          className="border rounded-2xl p-2 w-1/2 mt-3"
        />
        <br />
        <input
          onChange={(e) =>
            setRecipeData({ ...RecipeData, author: e.target.value })
          }
          placeholder="author"
          className="border rounded-2xl p-2 w-1/2 mt-3"
          type="text"
        />{" "}
        <br />
        <button
          onClick={onAddRecipeClick}
          className="border-transparent mt-5 bg-green-500 p-3 rounded-2xl text-white w-1/2"
        >
          ADD RECIPE
        </button>
      </div>
      

      <div>
        {recipeDetails.length > 0 ? (
          <div className="grid grid-cols-3 gap-3 mt-3 p-5 ">
            {recipeDetails.map((eachRecipe) => (
              <div
                className="bg-green-200 p-5 rounded-2xl"
                key={eachRecipe._id}
              >
                <h1 className="text-2xl font-bold">{eachRecipe.title}</h1>
                <h4>Ingredients:{eachRecipe.ingredients}</h4>
                <h4>Description: {eachRecipe.description}</h4>
                <h4>Preparation:{eachRecipe.preparation}</h4>
                <h4>Author:{eachRecipe.author}</h4>
                <button className="bg-pink-500 text-white p-3 rounded-3xl border-transparent mt-3" onClick={()=>onDeleteClick(eachRecipe._id)}>DELETE</button>
                <button className="bg-pink-500 text-white p-3 rounded-3xl border-transparent mt-3 mx-2">EDIT</button>
              </div>
            ))}
          </div>
        ) : (
          <h1>No Recipe Added Yet ....</h1>
        )}
      </div>



    </>
  );
};

export default Home;
