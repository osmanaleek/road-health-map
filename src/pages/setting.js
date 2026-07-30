import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Header from "../components/header";
import {
  Typography,
  Container,
  FormControl,
  InputLabel,
  Input,
  Button,
  Switch,
  FormControlLabel,
} from "@material-ui/core";

const useStyles = makeStyles((theme) => ({
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  formControl: {
    margin: theme.spacing(1),
    minWidth: 120,
  },
  button: {
    margin: theme.spacing(1),
  },
}));

const SettingsPage = () => {
  const classes = useStyles();
  const [email, setEmail] = useState("");
  const [notifications, setNotifications] = useState(false);

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handleNotificationsChange = (event) => {
    setNotifications(event.target.checked);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // submit form data
  };

  return (
    <div>
      <Header />
      <Container className={classes.container}>
        <Typography variant="h4" gutterBottom>
          Settings
        </Typography>
        <form onSubmit={handleSubmit}>
          <FormControl className={classes.formControl}>
            <InputLabel htmlFor="email">Email address</InputLabel>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
            />
          </FormControl>
          <FormControlLabel
            control={
              <Switch
                checked={notifications}
                onChange={handleNotificationsChange}
                name="notifications"
                color="primary"
              />
            }
            label="Notifications"
          />
          <Button
            type="submit"
            variant="contained"
            color="inherit"
            className={classes.button}
          >
            Save
          </Button>
        </form>
      </Container>
    </div>
  );
};

export default SettingsPage;
