// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

contract Donation {
    address[] public donors;
    uint[] public amounts;

    function donate() public payable {
        donors.push(msg.sender);
        amounts.push(msg.value);
    }

    function getDonations() public view returns (address[] memory, uint[] memory) {
        return (donors, amounts);
    }

    function getTotal() public view returns (uint) {
        uint total = 0;
        for (uint i = 0; i < amounts.length; i++) {
            total += amounts[i];
        }
        return total;
    }
}