// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {EIP712} from "@openzeppelin/contracts/utils/cryptography/EIP712.sol";
import {ECDSA} from "@openzeppelin/contracts/utils/cryptography/ECDSA.sol";

contract MyDapp is EIP712 {
    using ECDSA for bytes32;

    struct Message {
        address user;
        uint256 amount;
    }

    bytes32 private constant MESSAGE_TYPEHASH =
        keccak256("Message(address user,uint256 amount)");

    constructor() EIP712("MyDapp", "1") {}

    function hashMessage(Message memory m)
        public
        view
        returns (bytes32)
    {
        return _hashTypedDataV4(
            keccak256(abi.encode(
                MESSAGE_TYPEHASH,
                m.user,
                m.amount
            ))
        );
    }

    function recoverSigner(Message memory m, bytes memory sig)
        public
        view
        returns (address)
    {
        return hashMessage(m).recover(sig);
    }

    function verify(Message memory m, bytes memory sig)
        public
        view
        returns (bool)
    {
        return recoverSigner(m, sig) == m.user;
    }
}