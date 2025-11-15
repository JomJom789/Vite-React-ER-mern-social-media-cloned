import User from "../models/User.js";

/* -------------------------------------------------------------------------- */
/*                                  Get User                                  */
/* -------------------------------------------------------------------------- */
export const getUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);
    res.status(200).json(user);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

/* -------------------------------------------------------------------------- */
/*                              Get User Friends                              */
/* -------------------------------------------------------------------------- */
export const getUserFriends = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    const friends = await Promise.all(
      user.friends.map((id) => User.findById(id))
    );
    const formattedFriends = friends.map(
      ({ _id, firstName, lastName, occupation, location, picturePath }) => {
        return { _id, firstName, lastName, occupation, location, picturePath };
      }
    );
    res.status(200).json(formattedFriends);
  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};

/* -------------------------------------------------------------------------- */
/*                              Add Remove Friend                             */
/* -------------------------------------------------------------------------- */
export const addRemoveFriend = async (req, res) => {
  try {

    /* ---------------------------------- Data ---------------------------------- */
    const { id, friendId } = req.params;
    
    /* ----------------------------------- Log ---------------------------------- */
    console.log("Your ID: " + id);
    console.log("User ID: " + friendId);

    /* -------------------------------- Get User -------------------------------- */
    const user = await User.findById(id);
    const friend = await User.findById(friendId);

    /* ------------------- Check if you friend with that User ------------------- */
    if (user.friends.includes(friendId)) {
      user.friends = user.friends.filter((id) => id !== friendId);
      friend.friends = friend.friends.filter((id) => id !== id);
    } else {
      user.friends.push(friendId);
      friend.friends.push(id);
    }

    /* ---------------------------------- Save ---------------------------------- */
    await user.save();
    await friend.save();

    /* ----------------------------- Get All Friends ---------------------------- */
    const friends = await Promise.all(
      user.friends.map((id) => User.findById(id))
    );

    /* ----------------------------- Format Friends ----------------------------- */
    const formattedFriends = friends.map(
      ({ _id, firstName, lastName, occupation, location, picturePath }) => {
        return { 
          _id, 
          firstName, 
          lastName, 
          occupation, 
          location,
          picturePath
        };
      }
    );

    /* -------------------------------- Response -------------------------------- */
    res.status(200).json(formattedFriends);

  } catch (err) {
    res.status(404).json({ message: err.message });
  }
};
