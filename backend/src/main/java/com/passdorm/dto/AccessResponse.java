package com.passdorm.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AccessResponse {
    private boolean accessGranted;
    private String message;
    private String userName;
    private String userType;
}
