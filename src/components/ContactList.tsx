import {
  Box,
  Input,
  List,
  ListItem,
  Text,
  VStack,
  HStack,
  Avatar,
  Flex,
  InputGroup,
  InputLeftElement,
} from "@chakra-ui/react";
import { useMemo, useState } from "react";
import { useInbox } from "../context/InboxContext";
import { SearchIcon } from "@chakra-ui/icons";

function ContactList() {
  const { contacts, conversations, selectedPhone, setSelectedPhone } =
    useInbox();
  const [search, setSearch] = useState("");

  const filteredContacts = useMemo(() => {
    return contacts.filter(({ first_name, last_name, phone }) => {
      return (
        first_name.toLowerCase().includes(search.toLowerCase()) ||
        last_name.toLowerCase().includes(search.toLowerCase()) ||
        phone.includes(search)
      );
    });
  }, [contacts, search]);

  const getLastMessage = (phone: string) => {
    const lastMessage = conversations.find((c) => c.phone === phone);
    return lastMessage?.messages[lastMessage.messages.length - 1];
  };

  return (
    <Box>
      <Box
        w="full"
        borderBottom={"1px solid var(--color-divider)"}
        p={4}
        height={20}
      >
        <InputGroup mb={4}>
          <InputLeftElement pointerEvents="none">
            <SearchIcon color="var(--color-placeholder)" />
          </InputLeftElement>
          <Input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            color="var(--color-text)"
            _placeholder={{ color: "var(--color-placeholder)" }}
            borderRadius="md"
            pl="40px"
          />
        </InputGroup>
      </Box>
      <Text
        px={4}
        pt={4}
        textAlign="start"
        fontWeight="bold"
      >{`${filteredContacts.length} Conversations`}</Text>
      <List spacing={2} p={4}>
        {filteredContacts.map((contact) => {
          const lastMsg = getLastMessage(contact.phone);
          const isSelected = selectedPhone === contact.phone;

          return (
            <ListItem
              key={contact.phone}
              bg={isSelected ? "var(--color-active)" : "transparent"}
              borderRadius="md"
              p={3}
              cursor="pointer"
              _hover={{ bg: "var(--color-active)" }}
              onClick={() => setSelectedPhone(contact.phone)}
            >
              <HStack spacing={3}>
                <Avatar
                  bg="blue.500"
                  color="white"
                  name={`${contact.first_name} ${contact.last_name}`}
                  size="sm"
                />
                <VStack spacing={0} w="full" align="start">
                  <Flex justifyContent="space-between" width="full">
                    <Text fontWeight="bold" color="var(--color-text)">
                      {contact.first_name} {contact.last_name}
                    </Text>
                    <Box fontSize="xs" color="var(--color-muted)">
                      {lastMsg
                        ? new Date(lastMsg.timestamp).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                            hour12: false,
                          })
                        : ""}
                    </Box>
                  </Flex>

                  <Text
                    textAlign="start"
                    fontSize="sm"
                    color="var(--color-muted)"
                    noOfLines={1}
                  >
                    {lastMsg?.text ?? "No messages yet"}
                  </Text>
                </VStack>
              </HStack>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );
}

export default ContactList;
