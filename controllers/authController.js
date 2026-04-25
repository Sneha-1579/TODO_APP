exports.loginUser = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.send("Please fill all fields");
    }

    res.send("Login successful");
};