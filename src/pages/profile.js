import React, { useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import Grid from "@material-ui/core/Grid";
import Card from "@material-ui/core/Card";
import CardHeader from "@material-ui/core/CardHeader";
import CardContent from "@material-ui/core/CardContent";
import Avatar from "@material-ui/core/Avatar";
import Typography from "@material-ui/core/Typography";
import Header from "../components/header";
import Button from '@material-ui/core/Button';
import TextField from '@material-ui/core/TextField';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogContent from '@material-ui/core/DialogContent';
import DialogTitle from '@material-ui/core/DialogTitle';

const useStyles = makeStyles((theme) => ({
  root: {
    padding: theme.spacing(3, 2),
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    width: "100%",
  },
  avatar: {
    width: theme.spacing(10),
    height: theme.spacing(10),
    margin: "auto",
  },
}));

function ProfilePage() {

const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };
  const [discrpvalue,setDiscrpValue] = useState('');

  const handleDiscrpChange = (event) => {
    setDiscrpValue(event.target.value);
  };

  const classes = useStyles();

  return (
    <div>
      <Header />
      <Grid container>
        <Grid item xs={12}>
          <Card className={classes.card}>
            <CardHeader
              avatar={
                <Avatar
                  alt="Profile Picture"
                  src="/path/to/your/profile-picture.jpg"
                  className={classes.avatar}
                />
              }
              title="Your Name"
              subheader="your@email.com"
            />
            <CardContent>
              <Typography variant="body2" color="textSecondary" component="p">
                Additional information about your profile can be displayed here.
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Button variant="contained" color="success" onClick={handleClickOpen} style={{marginLeft:'40px',marginTop:'20px'}}>
        Update Profile Info
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Enter Details</DialogTitle>
        <DialogContent>
          <TextField
          type="file"
          id="image"
          label="profile pic"
          fullWidth
          />
          <TextField
            autoFocus
            margin="dense"
            id="name"
            label="Enter you Full name"
            type="text"
            fullWidth
            value={inputValue}
            onChange={handleInputChange}
            color='inherit'
          />
          <TextField
            id="filled-multiline-static"
            label="Description"
            multiline
            rows={4}
            autoFocus
            margin="dense"
            type="text"
            fullWidth
            value={discrpvalue}
            onChange={handleDiscrpChange}
            color='inherit'
            variant="filled"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="dark" variant="contained">
            Cancel
          </Button>
          <Button onClick={handleClose} color="dark" variant="contained">
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default ProfilePage;
