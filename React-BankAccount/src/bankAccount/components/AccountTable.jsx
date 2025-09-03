/*
	Generated on 03/09/2025 by UI Generator PRICES-IDE
	https://amanah.cs.ui.ac.id/research/ifml-regen
	version 3.8.0
*/
import React from 'react';
import { Link, useNavigate } from "react-router";
import { useParams } from "@/commons/hooks/useParams"

import { useAuth } from '@/commons/auth';
import { Button, Modal,Spinner } from '@/commons/components';

import * as Layouts from "@/commons/layouts";

const AccountTable = ({ listAccount,
	}) => {
  const { checkPermission } = useAuth();
  
  
  
  
  
  
  return (
  <>
    <Layouts.ListComponentTableLayout
  	  items={[listAccount]}
  	  itemsAttrs={[
          {
            id: "idAccount",
            condition: "",
            label: "Id Account",
  		  featureName: "id",
            editable:  false 
          }
  ,
          {
            id: "balance",
            condition: "",
            label: "Balance",
  		  featureName: "balance",
            editable:  false 
          }
  ]}
  	/>
  </>
  )
};

export default AccountTable;
