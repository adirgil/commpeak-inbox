import {
  Avatar,
  Box,
  HStack,
  Text,
  VStack,
  Input,
  Icon,
  IconButton,
} from "@chakra-ui/react";
import { useEffect, useRef, useState } from "react";
import { Contact, Conversation } from "../types";
import { IoMdSend } from "react-icons/io";

type Props = {
  contact: Contact;
  conversation: Conversation;
  sendMessage: (phone: string, message: string) => void;
};

function ConversationPanel({ contact, conversation, sendMessage }: Props) {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [conversation.messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const replacedText = input.replace(/\[([^\]]+)\]/g, (_, key) => {
      const val = (contact as any)[key];
      return val ?? `[${key}]`;
    });

    sendMessage(contact.phone, replacedText);
    setInput("");
  };

  return (
    <VStack align="stretch" height="100%" spacing={0}>
      {/* Header */}
      <HStack
        height={20}
        p={4}
        borderBottom="1px solid var(--color-divider)"
        justifyContent="center"
      >
        <Avatar
          bg="blue.500"
          color="white"
          size="sm"
          name={`${contact.first_name} ${contact.last_name}`}
        />
        <Box>
          <Text fontWeight="bold" color="var(--color-text)">
            {contact.first_name} {contact.last_name}
          </Text>
          <Text fontSize="sm" color="var(--color-muted)">
            {conversation.messages.length} messages
          </Text>
        </Box>
      </HStack>

      {/* Messages */}
      <VStack
        flex="1"
        p={4}
        spacing={3}
        overflowY="auto"
        align="stretch"
        bg="var(--color-bg)"
      >
        {conversation.messages.map((msg, index) => (
          <Box
            key={index}
            alignSelf={msg.sender === "me" ? "flex-end" : "flex-start"}
            bg={
              msg.sender === "me"
                ? "var(--color-active)"
                : "var(--color-incoming)"
            }
            color="var(--color-text)"
            borderRadius="lg"
            p={3}
            maxWidth="70%"
          >
            <Text>{msg.text}</Text>
            <Text
              fontSize="xs"
              color="var(--color-muted)"
              mt={1}
              textAlign="right"
            >
              {new Date(msg.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
                hour12: false,
              })}
            </Text>
          </Box>
        ))}
        <Box ref={messagesEndRef} />
      </VStack>

      {/* Input */}
      <HStack p={4} borderTop="1px solid var(--color-divider)">
        <Input
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          color="var(--color-text)"
          _placeholder={{ color: "var(--color-placeholder)" }}
        />

        <IconButton
          aria-label="Send message"
          icon={<Icon as={IoMdSend} boxSize={5} />}
          bg="blue.500"
          color="white"
          borderRadius="base"
          onClick={handleSend}
          isDisabled={!input.trim()}
          _hover={{ bg: "blue.600" }}
          _disabled={{ bg: "gray.300", cursor: "not-allowed" }}
        />
      </HStack>
    </VStack>
  );
}

export default ConversationPanel;
