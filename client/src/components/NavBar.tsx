import {Box, Flex, Button, Text, Container} from "@chakra-ui/react"
import {useColorModeValue, useColorMode} from "@/components/ui/color-mode"
import { IoMoon } from "react-icons/io5"
import {LuSun } from "react-icons/lu"

export default function NavBar(){
    const {colorMode, toggleColorMode } = useColorMode();

    return (
        <Container maxW={"900px"}>
            <Box bg={useColorModeValue("gray.200", "gray.800")} px={4} my={4} borderRadius={30}>
                <Flex h={16} alignItems={"center"} justifyContent={"space-between"}>
                    {/* left side */}
                    <Flex
                        justifyContent={"center"}
                        alignItems = {"center"}
                        gap = {3}
                        display = {{base: "none", sm: "flex"}}
                    >
                        <img src='/react.png' alt='logo' width={50} height={50} />
                        <Text fontSize = {"40"}>+</Text>
                        <img src='/go.png' alt='logo' width={40} height={40} />
                        <Text fontSize={"40"}>=</Text>
                        <img src='/explode.png' alt='logo' width={50} height={50} />
                    </Flex>

                    {/* Right Side */}
                    <Flex alignItems={"center"} gap={3}>
                        <Text fontSize={"lg"} fontWeight={500}>
                            Daily Tasks
                        </Text>
                        {/* Toggle Color Mode */}
                        <Button onClick={toggleColorMode}>
                            {colorMode === "light" ? <IoMoon /> : <LuSun size ={20} />}
                        </Button>
                    </Flex>
                </Flex>
            </Box>
        </Container>
    )
}