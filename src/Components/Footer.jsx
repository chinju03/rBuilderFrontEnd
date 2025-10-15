import React from 'react'
import { Box, Typography, Link, Stack, Divider } from "@mui/material";

function Footer() {
  return (
    <>
     <Box
      sx={{
        mt: 8,
        py: 3,
        px: 2,
        backgroundColor: "#0f3d86ff",
        borderTop: "1px solid #1c2499ff",
      }}
    >
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems="center"
        spacing={2}
      >
        {/* Left side - App name */}
        <Typography variant="body1" color="white" sx={{ fontWeight: 500 }}>
          ResumeBuilder © {new Date().getFullYear()}
        </Typography>

        {/* Middle - Navigation Links */}
        {/* <Stack direction="row" spacing={2}>
          <Link href="#about" underline="hover" color="text.secondary">
            About
          </Link>
          <Link href="#features" underline="hover" color="text.secondary">
            Features
          </Link>
          <Link href="#contact" underline="hover" color="text.secondary">
            Contact
          </Link>
        </Stack> */}

        {/* Right side - Credits or tagline */}
        {/* <Typography variant="body2" color="text.secondary">
          Built with ❤️ using React & MUI
        </Typography> */}
      </Stack>

      <Divider sx={{ my: 2 }} />

      <Typography variant="caption" color="white" textAlign="center" display="block">
        Designed by ResumeBuilder Team. All rights reserved.
      </Typography>
    </Box>
    </>
  )
}

export default Footer