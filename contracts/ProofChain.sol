// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ProofChain {
    
    struct Item {
        string name;
        string description;
        string photoHash;
        address owner;
        uint256 timestamp;
        bool isLost;
    }

    uint256 public itemCount = 0;
    mapping(uint256 => Item) public items;

    event ItemRegistered(uint256 itemId, address owner);
    event ItemStatusUpdated(uint256 itemId, bool isLost);

    // Register a new item
    function registerItem(string memory _name, string memory _description, string memory _photoHash) public {
        itemCount++;
        items[itemCount] = Item({
            name: _name,
            description: _description,
            photoHash: _photoHash,
            owner: msg.sender,
            timestamp: block.timestamp,
            isLost: false
        });

        emit ItemRegistered(itemCount, msg.sender);
    }

    // Report an item as lost or found
    function updateItemStatus(uint256 _itemId, bool _isLost) public {
        Item storage item = items[_itemId];
        require(item.owner == msg.sender, "Only owner can update status");
        item.isLost = _isLost;

        emit ItemStatusUpdated(_itemId, _isLost);
    }

    // Verify ownership
    function verifyOwner(uint256 _itemId) public view returns (address) {
        return items[_itemId].owner;
    }
}
