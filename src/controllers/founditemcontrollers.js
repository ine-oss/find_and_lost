
// This file handles found-item operations.

// Report a newly found item
export const createFoundItem = (req, res) => {

    // Get information about the found item
    const { itemName, category, description, location } = req.body;

    // Check whether required information is missing
    if (!itemName || !category || !description || !location) {
        return res.status(400).json({
            success: false,
            message: "Please provide all item information"
        });
    }

    // Temporary response.
    // Later, save the found item in the database.
    res.status(201).json({
        success: true,
        message: "Found item report received",
        itemName: itemName,
        category: category
    });
};


// Get all found items
export const getAllFoundItems = (req, res) => {

    // Later, retrieve all found items from the database
    res.status(200).json({
        success: true,
        message: "All found items retrieved"
    });
};


// Get one found item
export const getFoundItemById = (req, res) => {

    // Get the item ID from the URL
    const itemId = req.params.id;

    // Later, search for the item in the database
    res.status(200).json({
        success: true,
        message: "Found item retrieved",
        itemId: itemId
    });
};


// Update a found-item report
export const updateFoundItem = (req, res) => {

    // Get the item ID
    const itemId = req.params.id;

    // Get updated information
    const { itemName, description, location } = req.body;

    // Later, update the database record
    res.status(200).json({
        success: true,
        message: "Found item update received",
        itemId: itemId,
        itemName: itemName,
        description: description,
        location: location
    });
};


// Delete a found-item report
export const deleteFoundItem = (req, res) => {

    // Get the item ID
    const itemId = req.params.id;

    // Later, delete the record from the database
    res.status(200).json({
        success: true,
        message: "Found item deletion requested",
        itemId: itemId
    });
};
