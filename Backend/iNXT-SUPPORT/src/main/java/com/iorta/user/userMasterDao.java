package com.iorta.user;

import jakarta.persistence.*;

@Entity
@Table(name = "tm_user_master")
public class userMasterDao {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "um_id")
    private Long id;

    @Column(name = "um_code", nullable = false, unique = true)
    private String umCode;

    @Column(name = "um_name", nullable = false, unique = true)
    private String um_name;
    
    @Column(name = "um_password")
    private String password;

    @Column(name = "um_email_id")
    private String email;

    @Column(name = "um_role_id")
    private Integer roleId;

    @Column(name = "um_frz_flag")
    private String frozenFlag;

    @Column(name = "um_mobile_no")
    private String mobileNo;

    @Column(name = "um_created_by")
    private String createdBy;

    @Column(name = "um_created_date")
    private String createdDate;

    public String getUm_name() {
		return um_name;
	}

	public void setUm_name(String um_name) {
		this.um_name = um_name;
	}

	@Column(name = "um_modified_by")
    private String modifiedBy;

    @Column(name = "um_modified_date")
    private String modifiedDate;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getUmCode() {
		return umCode;
	}

	public void setUmCode(String umCode) {
		this.umCode = umCode;
	}
 
	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public Integer getRoleId() {
		return roleId;
	}

	public void setRoleId(Integer roleId) {
		this.roleId = roleId;
	}

	public String getFrozenFlag() {
		return frozenFlag;
	}

	public void setFrozenFlag(String frozenFlag) {
		this.frozenFlag = frozenFlag;
	}

	public String getMobileNo() {
		return mobileNo;
	}

	public void setMobileNo(String mobileNo) {
		this.mobileNo = mobileNo;
	}

	public String getCreatedBy() {
		return createdBy;
	}

	public void setCreatedBy(String createdBy) {
		this.createdBy = createdBy;
	}

	public String getCreatedDate() {
		return createdDate;
	}

	public void setCreatedDate(String createdDate) {
		this.createdDate = createdDate;
	}

	public String getModifiedBy() {
		return modifiedBy;
	}

	public void setModifiedBy(String modifiedBy) {
		this.modifiedBy = modifiedBy;
	}

	public String getModifiedDate() {
		return modifiedDate;
	}

	public void setModifiedDate(String modifiedDate) {
		this.modifiedDate = modifiedDate;
	}

}
