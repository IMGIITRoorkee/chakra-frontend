import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import CloseIcon from "@mui/icons-material/Close";
import ButtonUnstyled from "@mui/base/ButtonUnstyled";
import Box from "@mui/material/Box";
import OutlinedInput from "@mui/material/OutlinedInput";
import Chip from "@mui/material/Chip";
import styles from "../../../styles/AddPageModal/index.module.css";
import IconButton from "@mui/material/IconButton";

function AddPageModal() {
  const [personName, setPersonName] = useState([]);
  const [parentNode, setParentNode] = useState("");
  const [specialNode, setSpecialNode] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescrition] = useState("");
  const [template, setTemplate] = useState("");

  const options1 = [
    { id: 1, name: "IITR HOME" },
    { id: 2, name: "CSE DEPT" },
    { id: 3, name: "ECE DEPT" },
    { id: 4, name: "ARCH DEPT" },
    { id: 3, name: "HOSPIATL" },
  ];

  const persons = [
    { id: 1, name: "Oliver Hansen", role: "Student" },
    { id: 2, name: "Van Henry", role: "Maintainer" },
    { id: 3, name: "April Tucker", role: "Maintainer" },
    { id: 4, name: "Ralph Hubbard", role: "Faculty" },
    { id: 5, name: "Omar Alexander", role: "Student" },
    { id: 6, name: "Carlos Abbott", role: "Student" },
    { id: 7, name: "Miriam Wagner", role: "Student" },
    { id: 8, name: "Bradley Wilkerson", role: "Student" },
    { id: 9, name: "Virginia Andrews", role: "Faculty" },
    { id: 10, name: "Kelly Snyder", role: "Maintainer" },
  ];

  const handleChangeParentNode = (event) => {
    setParentNode(event.target.value);
  };
  const handleChangeSpeciaLNode = (event) => {
    setSpecialNode(event.target.value);
  };
  const handleChangeTitle = (event) => {
    setTitle(event.target.value);
  };
  const handleChangeDescription = (event) => {
    setDescrition(event.target.value);
  };
  const handleChangeTemplate = (event) => {
    setTemplate(event.target.value);
  };
  const handleChangeAccess = (event) => {
    setPersonName(event.target.value);
  };
  const handleClose = (event) => {
    //handle close button
  };

  const handleSubmit = (event) => {
    //handle submit
  };

  return (
    <div className={styles.addpageContainer}>
      <div id={styles.addpageForm}>
        <div id={styles.headingClosebutton}>
          <div>
            <p id={styles.headingText}> Add new page:</p>
          </div>
          <div>
            <IconButton aria-label="delete" onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </div>
        </div>
        <div id={styles.formFields}>
          <div id={styles.specialParentNode}>
            <FormControl id={styles.specialnode} size="small">
              <InputLabel
                id="labelSpecialNode"
                className={styles.selectfieldLabel}
              >
                Special Node
              </InputLabel>
              <Select
                labelId="labelSpecialNode"
                className={styles.selectfield}
                value={specialNode}
                label="Special Node"
                size="small"
                onChange={handleChangeSpeciaLNode}
              >
                {options1.map((node) => (
                  <MenuItem key={node.name} value={node.name}>
                    {node.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl id={styles.parentnode} size="small">
              <InputLabel
                id="labelParentNode"
                className={styles.selectfieldLabel}
              >
                Parent Node
              </InputLabel>
              <Select
                labelId="labelParentNode"
                className={styles.selectfield}
                value={parentNode}
                onChange={handleChangeParentNode}
                size="small"
                label="Parent Node"
              >
                {options1.map((node) => (
                  <MenuItem key={node.name} value={node.name}>
                    {node.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
          <FormControl className={styles.textfieldControl}>
            <InputLabel
              shrink
              htmlFor="textfield-input"
              className={styles.textfieldLabel}
            >
              Page Title:
            </InputLabel>
            <TextField
              className={styles.textfieldInput}
              margin="dense"
              size="small"
              value={title}
              onChange={handleChangeTitle}
            />
          </FormControl>
          <FormControl className={styles.textfieldControl}>
            <InputLabel
              shrink
              htmlFor="textfield-input"
              className={styles.textfieldLabel}
            >
              Page Description:
            </InputLabel>
            <TextField
              className={styles.textfieldInput}
              margin="dense"
              value={description}
              onChange={handleChangeDescription}
            />
          </FormControl>
          <div id={styles.templateAccess}>
            <FormControl id={styles.initialtemplate} size="small">
              <InputLabel
                id="initialtemplate"
                className={styles.selectfieldLabel}
              >
                Initial Template
              </InputLabel>
              <Select
                labelId="initialtemplate"
                className={styles.selectfield}
                value={template}
                label="Initial Template "
                onChange={handleChangeTemplate}
              >
                {options1.map((node) => (
                  <MenuItem key={node.name} value={node.id}>
                    {node.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl id={styles.accessfield} size="small">
              <InputLabel
                id="grantaccessto"
                className={styles.selectfieldLabel}
              >
                Grant Access To:
              </InputLabel>
              <Select
                labelId="grantaccessto"
                multiple
                value={personName}
                onChange={handleChangeAccess}
                input={<OutlinedInput label="Grant Access To: " />}
                renderValue={(selected) => (
                  <Box
                    id={styles.boxformultiselect}
                    sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}
                  >
                    {selected.map((value) => (
                      <Chip
                        key={value}
                        label={value}
                        id={styles.selectedValues}
                      />
                    ))}
                  </Box>
                )}
                MenuProps={{
                  PaperProps: {
                    style: {
                      maxHeight: 48 * 4.5 + 8,
                      width: 250,
                    },
                  },
                }}
              >
                {persons.map((person) => (
                  <MenuItem
                    key={person.id}
                    value={person.name + ", " + person.role}
                  >
                    {person.name},{person.role}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
        </div>
        <ButtonUnstyled id={styles.createButton} onClick={handleSubmit}>
          Create New Page
        </ButtonUnstyled>
      </div>
    </div>
  );
}
export default AddPageModal;
