
import { Box } from "@mui/material"

const Login = () => {
    return (
        <Box sx={{ display: "flex", width: "100vw", height: "100vh", backgroundColor: "#f4f5f7" }}>
            <Box sx={{
                display: { xs: "none", sm: "block" },
                width: { sm: "45%", md: "60%", lg: "70%" }, height: "100%", backgroundColor: 'blue'
            }}>
                Image
            </Box>
            <Box sx={{ width: { xs: "100%", sm : "55%",md: "40%", lg: "30%" }, height: "100%", backgroundColor: "#fff" }}>
                <Box sx={{ width: "100%", height: "85%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    Login Form
                </Box>
                <Box sx={{ width: "100%", height: "15%", backgroundColor: "#f4f5f7" }}>
                    Footer
                </Box>
            </Box>
        </Box>
    )
}

export default Login