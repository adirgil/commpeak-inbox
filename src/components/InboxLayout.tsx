import { Box, Flex } from "@chakra-ui/react";
import { useInbox } from "../context/InboxContext";
import ContactList from "./ContactList";
import ConversationPanel from "./ConversationPanel";

function InboxLayout() {
  const { contacts, conversations, selectedPhone, sendMessage } = useInbox();

  const selectedConversation = conversations.find(
    (conv) => conv.phone === selectedPhone
  );
  const selectedContact = contacts.find(
    (contact) => contact.phone === selectedPhone
  );

  return (
    <Flex height="100vh" border={"6px solid var(--color-divider)"}>
      <Box
        width={{ base: "100%", md: "30%" }}
        borderRight="1px solid var(--color-divider)"
        overflowY="auto"
      >
        <ContactList />
      </Box>

      <Box flex="1" bg="var(--color-bg)" overflowY="auto">
        {selectedContact && selectedConversation ? (
          <ConversationPanel
            contact={selectedContact}
            conversation={selectedConversation}
            sendMessage={sendMessage}
          />
        ) : (
          <Box p={6} color="var(--color-muted)">
            Select a conversation to start
          </Box>
        )}
      </Box>
    </Flex>
  );
}

export default InboxLayout;
