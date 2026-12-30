
// This file handles lost-item operations.

// Report a new lost item
export const createLostItem = (req, res) => {

    // Get lost-item information from the request body
    const { itemName, category, description, location } = req.body;

    // Check whether important information is missing
    if (!itemName || !category || !description || !location) {
        return res.status(400).json({
            success: false,
            message: "Please provide all item information"
        });
    }

    // Temporary response.
    // Later, we will save this report in the database.
    res.status(201).json({
        success: true,
        message: "Lost item report received",
        itemName: itemName,
        category: category
    });
};


// Get all lost items
export const getAllLostItems = (req, res) => {

    // Later, retrieve all lost items from the database
    res.status(200).json({
        success: true,
        message: "All lost items retrieved"
    });
};


// Get one lost item using its ID
export const getLostItemById = (req, res) => {

    // Get the item ID from the URL
    const itemId = req.params.id;

    // Later, find this item in the database
    res.status(200).json({
        success: true,
        message: "Lost item retrieved",
        itemId: itemId
    });
};


// Update a lost-item report
export const updateLostItem = (req, res) => {

    // Get the ID of the item to update
    const itemId = req.params.id;

    // Get the new information from the request body
    const { itemName, description, location } = req.body;

    // Later, update the database record
    res.status(200).json({
        success: true,
        message: "Lost item update received",
        itemId: itemId,
        itemName: itemName,
        description: description,
        location: location
    });
};


// Delete a lost-item report
export const deleteLostItem = (req, res) => {

    // Get the ID of the item to delete
    const itemId = req.params.id;

    // Later, delete the record from the database
    res.status(200).json({
        success: true,
        message: "Lost item deletion requested",
        itemId: itemId
    });
};
